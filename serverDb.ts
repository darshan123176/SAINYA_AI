import fs from "fs";
import path from "path";

// Define schema interfaces
interface Equipment {
  id: string;
  name: string;
  service: string;
  category: string;
  description: string;
  specifications: string;
  origin: string;
  image_url: string;
}

interface DocumentItem {
  id: string;
  name: string;
  content: string;
  word_count: number;
  uploaded_at: string;
}

interface QuizHistory {
  id: string;
  title: string;
  score: number;
  total: number;
  date: string;
  details: string | null;
}

interface DbData {
  equipment: Equipment[];
  documents: DocumentItem[];
  quiz_history: QuizHistory[];
}

const DEFAULT_DATA: DbData = {
  equipment: [],
  documents: [],
  quiz_history: []
};

class Statement {
  private sql: string;
  private db: Database;

  constructor(sql: string, db: Database) {
    this.sql = sql;
    this.db = db;
  }

  run(...args: any[]): this {
    // Determine callback if any
    let callback: ((err: Error | null) => void) | undefined;
    const params: any[] = [];

    for (const arg of args) {
      if (typeof arg === "function") {
        callback = arg;
      } else {
        params.push(arg);
      }
    }

    this.db.run(this.sql, params, callback);
    return this;
  }

  finalize(callback?: (err: Error | null) => void): void {
    if (callback) {
      setTimeout(() => callback(null), 0);
    }
  }
}

export class Database {
  private jsonPath: string;
  private data: DbData;

  constructor(dbPath: string, callback?: (err: Error | null) => void) {
    // Change extension to .json for our pure-JS database
    const parsedPath = path.parse(dbPath);
    const dir = parsedPath.dir;
    this.jsonPath = path.join(dir, "sainya_ai.json");

    // Ensure database directory exists
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // Load data from file or initialize with defaults
    try {
      if (fs.existsSync(this.jsonPath)) {
        const fileContent = fs.readFileSync(this.jsonPath, "utf-8");
        this.data = JSON.parse(fileContent);
        
        // Ensure all arrays exist
        if (!this.data.equipment) this.data.equipment = [];
        if (!this.data.documents) this.data.documents = [];
        if (!this.data.quiz_history) this.data.quiz_history = [];
      } else {
        this.data = { ...DEFAULT_DATA };
        fs.writeFileSync(this.jsonPath, JSON.stringify(this.data, null, 2), "utf-8");
      }
      
      if (callback) {
        setTimeout(() => callback(null), 0);
      }
    } catch (err: any) {
      console.error("Failed to initialize JSON database:", err);
      this.data = { ...DEFAULT_DATA };
      if (callback) {
        setTimeout(() => callback(err), 0);
      }
    }
  }

  private saveData(): void {
    try {
      fs.writeFileSync(this.jsonPath, JSON.stringify(this.data, null, 2), "utf-8");
    } catch (err) {
      console.error("Error writing database to disk:", err);
    }
  }

  serialize(callback: () => void): void {
    // In our synchronous implementation, serialize simply calls the callback
    callback();
  }

  prepare(sql: string): Statement {
    return new Statement(sql, this);
  }

  run(sql: string, params?: any[] | ((err: Error | null) => void), callback?: (err: Error | null) => void): this {
    let actualParams: any[] = [];
    let actualCallback: ((err: Error | null) => void) | undefined;

    if (typeof params === "function") {
      actualCallback = params;
    } else if (Array.isArray(params)) {
      actualParams = params;
      actualCallback = callback;
    } else {
      actualCallback = callback;
    }

    const normalizedSql = sql.replace(/\s+/g, " ").trim().toLowerCase();

    try {
      if (normalizedSql.includes("create table")) {
        // Table creation is handled automatically in constructor/initialization
      } else if (normalizedSql.includes("insert into equipment")) {
        const [id, name, service, category, description, specifications, origin, image_url] = actualParams;
        const idx = this.data.equipment.findIndex(e => e.id === id);
        const newEq: Equipment = { id, name, service, category, description, specifications, origin, image_url };
        
        if (idx >= 0) {
          this.data.equipment[idx] = newEq;
        } else {
          this.data.equipment.push(newEq);
        }
        this.saveData();
      } else if (normalizedSql.includes("insert into documents")) {
        const [id, name, content, word_count, uploaded_at] = actualParams;
        this.data.documents.push({ id, name, content, word_count: Number(word_count), uploaded_at });
        this.saveData();
      } else if (normalizedSql.includes("insert into quiz_history")) {
        const [id, title, score, total, date, details] = actualParams;
        this.data.quiz_history.push({
          id,
          title: title || "General Defence Quiz",
          score: Number(score),
          total: Number(total),
          date,
          details
        });
        this.saveData();
      } else if (normalizedSql.includes("delete from documents")) {
        const id = actualParams[0];
        this.data.documents = this.data.documents.filter(d => d.id !== id);
        this.saveData();
      } else if (normalizedSql.includes("delete from quiz_history")) {
        const id = actualParams[0];
        this.data.quiz_history = this.data.quiz_history.filter(q => q.id !== id);
        this.saveData();
      }

      if (actualCallback) {
        setTimeout(() => actualCallback!(null), 0);
      }
    } catch (err: any) {
      if (actualCallback) {
        setTimeout(() => actualCallback!(err), 0);
      }
    }

    return this;
  }

  get(sql: string, params?: any[] | ((err: Error | null, row: any) => void), callback?: (err: Error | null, row: any) => void): this {
    let actualParams: any[] = [];
    let actualCallback: ((err: Error | null, row: any) => void) | undefined;

    if (typeof params === "function") {
      actualCallback = params;
    } else if (Array.isArray(params)) {
      actualParams = params;
      actualCallback = callback;
    } else {
      actualCallback = callback;
    }

    const normalizedSql = sql.replace(/\s+/g, " ").trim().toLowerCase();

    try {
      let row: any = null;

      if (normalizedSql.includes("select count(*) as count from equipment")) {
        row = { count: this.data.equipment.length };
      } else if (normalizedSql.includes("select count(*) as count from documents")) {
        row = { count: this.data.documents.length };
      } else if (normalizedSql.includes("quiz_history") && normalizedSql.includes("avg")) {
        const count = this.data.quiz_history.length;
        let sum = 0;
        this.data.quiz_history.forEach(q => {
          const score = Number(q.score) || 0;
          const total = Number(q.total) || 1;
          sum += (score / total) * 100;
        });
        const avgScore = count > 0 ? (sum / count) : 0;
        row = { count, avgScore };
      } else if (normalizedSql.includes("from documents where id = ?")) {
        const id = actualParams[0];
        const doc = this.data.documents.find(d => d.id === id);
        row = doc ? { name: doc.name, content: doc.content } : null;
      }

      if (actualCallback) {
        setTimeout(() => actualCallback!(null, row), 0);
      }
    } catch (err: any) {
      if (actualCallback) {
        setTimeout(() => actualCallback!(err, null), 0);
      }
    }

    return this;
  }

  all(sql: string, params?: any[] | ((err: Error | null, rows: any[]) => void), callback?: (err: Error | null, rows: any[]) => void): this {
    let actualParams: any[] = [];
    let actualCallback: ((err: Error | null, rows: any[]) => void) | undefined;

    if (typeof params === "function") {
      actualCallback = params;
    } else if (Array.isArray(params)) {
      actualParams = params;
      actualCallback = callback;
    } else {
      actualCallback = callback;
    }

    const normalizedSql = sql.replace(/\s+/g, " ").trim().toLowerCase();

    try {
      let rows: any[] = [];

      if (normalizedSql.includes("group by service")) {
        const counts: Record<string, number> = {};
        this.data.equipment.forEach(eq => {
          counts[eq.service] = (counts[eq.service] || 0) + 1;
        });
        rows = Object.entries(counts).map(([service, count]) => ({ service, count }));
      } else if (normalizedSql.includes("from quiz_history order by date desc limit 5")) {
        const sorted = [...this.data.quiz_history].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        rows = sorted.slice(0, 5).map(q => ({
          title: q.title,
          score: q.score,
          total: q.total,
          date: q.date
        }));
      } else if (normalizedSql.includes("from documents order by uploaded_at desc")) {
        const sorted = [...this.data.documents].sort((a, b) => new Date(b.uploaded_at).getTime() - new Date(a.uploaded_at).getTime());
        rows = sorted.map(d => ({
          id: d.id,
          name: d.name,
          wordCount: d.word_count,
          uploadedAt: d.uploaded_at
        }));
      } else if (normalizedSql.includes("from quiz_history order by date desc")) {
        const sorted = [...this.data.quiz_history].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        rows = sorted.map(q => ({
          id: q.id,
          title: q.title,
          score: q.score,
          total: q.total,
          date: q.date
        }));
      } else if (normalizedSql.includes("from equipment where 1=1")) {
        let results = [...this.data.equipment];
        
        // Parameter tracking index
        const hasSearch = sql.includes("name LIKE ?") || sql.includes("name like ?");
        const hasService = sql.includes("service = ?");
        const hasCategory = sql.includes("category = ?");

        let searchTerm: string | null = null;
        let serviceVal: string | null = null;
        let categoryVal: string | null = null;

        if (hasSearch) {
          searchTerm = actualParams[0].replace(/%/g, "").toLowerCase();
        }
        
        if (hasService) {
          serviceVal = actualParams[hasSearch ? 3 : 0];
        }

        if (hasCategory) {
          categoryVal = actualParams[hasSearch ? (hasService ? 4 : 3) : (hasService ? 1 : 0)];
        }

        if (searchTerm) {
          results = results.filter(eq =>
            eq.name.toLowerCase().includes(searchTerm!) ||
            eq.description.toLowerCase().includes(searchTerm!) ||
            eq.category.toLowerCase().includes(searchTerm!)
          );
        }
        if (serviceVal) {
          results = results.filter(eq => eq.service === serviceVal);
        }
        if (categoryVal) {
          results = results.filter(eq => eq.category === categoryVal);
        }

        rows = results;
      }

      if (actualCallback) {
        setTimeout(() => actualCallback!(null, rows), 0);
      }
    } catch (err: any) {
      if (actualCallback) {
        setTimeout(() => actualCallback!(err, []), 0);
      }
    }

    return this;
  }
}

const sqlite3 = {
  Database
};

export default sqlite3;

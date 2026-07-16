import fs from 'fs';
import path from 'path';

export interface HistoryRecord {
  id: string;
  filename: string;
  rowCount: number;
  provider: string;
  mappingAccuracy: number;
  createdAt: string;
  status: 'completed' | 'failed';
}

const HISTORY_FILE = path.join(process.cwd(), 'history.json');

export class HistoryService {
  private records: HistoryRecord[] = [];

  constructor() {
    this.records = this.loadFromFile();
  }

  private loadFromFile(): HistoryRecord[] {
    try {
      if (fs.existsSync(HISTORY_FILE)) {
        const fileContent = fs.readFileSync(HISTORY_FILE, 'utf-8');
        return JSON.parse(fileContent) || [];
      }
    } catch (error) {
      console.error('Error loading import history:', error);
    }
    return [];
  }

  public getHistory(): HistoryRecord[] {
    return [...this.records].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public addRecord(record: Omit<HistoryRecord, 'id' | 'createdAt'>): HistoryRecord {
    const newRecord: HistoryRecord = {
      ...record,
      id: Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString(),
    };

    this.records.push(newRecord);

    try {
      fs.writeFileSync(HISTORY_FILE, JSON.stringify(this.records, null, 2), 'utf-8');
    } catch (error) {
      console.error('Failed to save import history:', error);
    }

    return newRecord;
  }

  public clearHistory(): void {
    this.records = [];
    try {
      if (fs.existsSync(HISTORY_FILE)) {
        fs.unlinkSync(HISTORY_FILE);
      }
    } catch (error) {
      console.error('Failed to clear import history file:', error);
    }
  }
}

export const historyService = new HistoryService();

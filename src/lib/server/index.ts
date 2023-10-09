import Database from 'better-sqlite3';
import SqlString from 'sqlstring-sqlite';
import type { Player } from './types';

const db = new Database(':nhl_db:');

export function getInitialPlayers(limit = 50): Player[] {
  const sql = SqlString.format("SELECT id as id, name as name, position as position, teamId as teamId from players limit ?", limit);
//   console.log(sql);
  const stmnt = db.prepare(sql);
  const rows = stmnt.all();
  return rows as Player[];
}

export function search(term: string, limit = 50): Player[] {
    console.log(term);
    let searchterm = "%"+term+"%";
    const sql = SqlString.format("SELECT p.id as id, p.name as name, p.position as position, teamId as teamId from players p where p.name like ? limit ?", [searchterm, limit]);
    const statement = db.prepare(sql);
    const rows = statement.all();

    return rows as Player[];
}
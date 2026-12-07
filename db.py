import sqlite3 as sql3

class DBMS:
	def __init__(self, db_name='cai_database'):
		""" no need to add the .db extenstion in the db_name """
		self.DB_NAME = db_name + '.db'
		self.connection = None
		self.cursor = None

	def connect(self, db_name="cai_database.db"):
		if self.connection == None:
			self.connection = sql3.connect(database=db_name)
			self.cursor = self.connection.cursor()
			self.cursor.execute('PRAGMA foreign_keys = ON;')

	def is_connected(self):
		return bool(self.connection)

	def is_table(self, name):
		if self.is_connected():
			row = self.cursor.execute("select 1 from sqlite_master where type = 'table' and name = ?;", (name,))
			return self.cursor.fetchone()
		return False

	def close(self):
		self.connection.close()
		self.connection = None
		self.cursor = None

	def create_profile_table(self):
		self.connect()
		self.cursor.execute("create table if not exists profile (tupc_id text primary key, email text not null, fname text not null, lname text not null, password text not null);")
		self.connection.commit()
		self.close()

	def save_profile(self, details):
		self.create_profile_table()

		self.connect()

		self.cursor.execute("insert into profile (tupc_id, email, fname, lname, password) values (?, ?, ?, ?, ?);", details)

		self.connection.commit()
		self.close()

	def save_record(self, record_details):
		self.create_leaderboard_table()

		self.connect()

		self.cursor.execute("insert into leaderboard (record_id integer primary key, tupc_id text not null, score integer not null, date date not null, seconds_elapsed integer not null) values (?, ?, ?, ?, ?);", record_details)

		self.connection.commit()
		self.close()

	def fetch_profile(self, tupc_id, password):
		self.connect()
		print(tupc_id, password, flush=True)
		if self.is_table('profile'):
			self.cursor.execute("select tupc_id, email, fname, lname from profile where tupc_id = ? and password = ?", (tupc_id, password))
			print('is table', flush=True)
			fetched = self.cursor.fetchone()
			print(fetched, flush=True)
			return fetched
		
		print("close", flush=True)
		self.close()

	def create_quiz_results_table(self):
		self.cursor.execute("""
			CREATE TABLE IF NOT EXISTS quiz_results (
				id INTEGER PRIMARY KEY AUTOINCREMENT,
				tupc_id TEXT,
				difficulty TEXT NOT NULL,
				score INTEGER NOT NULL,
				total INTEGER NOT NULL,
				completed_at TIMESTAMP,
				FOREIGN KEY (tupc_id) REFERENCES profile(tupc_id)
			);
		""")
		self.connection.commit()

	def save_quiz_result(self, tupc_id, difficulty, score, total):
		from datetime import datetime
		self.connect()
		self.create_quiz_results_table()
		self.cursor.execute("""
			INSERT INTO quiz_results (tupc_id, difficulty, score, total, completed_at)
			VALUES (?, ?, ?, ?, ?);
		""", (tupc_id, difficulty, score, total, datetime.now().strftime("%Y-%m-%d %H:%M:%S")))
		self.connection.commit()
		self.close()
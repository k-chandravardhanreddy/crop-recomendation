import sqlite3

def display_feedback():
    try:
        conn = sqlite3.connect('database.db')
        cursor = conn.cursor()
        
        # Check if table exists
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='feedback'")
        if not cursor.fetchone():
            print("\n[Info] No feedback records table found yet. Submit a message on the Contact page first!")
            conn.close()
            return
            
        cursor.execute("SELECT id, name, email, subject, message, timestamp FROM feedback ORDER BY id DESC")
        rows = cursor.fetchall()
        conn.close()
        
        if not rows:
            print("\n[Info] The feedback table is currently empty.")
            return
            
        print("\n" + "="*80)
        print("                        SUBMITTED FEEDBACK ENTRIES")
        print("="*80)
        
        for r in rows:
            print(f"ID: {r[0]} | Date: {r[5]}")
            print(f"Name: {r[1]} ({r[2]})")
            print(f"Subject: {r[3]}")
            print(f"Message: {r[4]}")
            print("-" * 80)
            
    except Exception as e:
        print(f"Error querying database: {e}")

if __name__ == "__main__":
    display_feedback()

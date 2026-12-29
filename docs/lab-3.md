# Lab 3: proposal pages

Notes for chapters 5.4 to 5.9.

- The database-down result for proposals, in words: If the database write fails, safeWrite catches the error, logs one line with the proposal label and error, returns false, and lets the visitor continue without seeing a tracking error.
- The flush and the cap: When the page becomes hidden or closes, the tracker sends any unsent heartbeat data. Tracking stops after the 30-minute visible-time cap.
- The heartbeat budget: (cap in seconds) / (interval in seconds) = 1800 / 20 = 90 heartbeats per visit.

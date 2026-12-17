# Candidate Excuses — Comparison and Selection

Bounty: a cron job that should run monthly instead fired every minute.
The entry must be exactly one line, at most 140 characters, and be judged
pairwise on being the sharpest, most characterful, and most fitting excuse.

## The seven candidates

1. **The misreading (v1 draft)**
   "My mistake — I read 'monthly' as 'every minute,' so I sent January's report 43,200 times before lunch."
   Concrete cause (misreading the schedule), concrete consequence (43,200 sends,
   i.e. every minute of a 30-day month), and a time-compression punchline
   ("before lunch"). Very fitting; the em dash makes it non-ASCII, which risks
   character-count ambiguity.

2. **The pre-delivery**
   "I wasn't spamming everyone. I was just pre-delivering next month's excuses, one per minute, forever."
   Characterful and funny, but meta (an excuse about excuses) and it never names
   the monthly-vs-minute mix-up, so it fits the prompt less directly.

3. **The long meeting**
   "Sorry — the meeting ran long, so I thought 'monthly sync' meant syncing every 60 seconds until someone screamed."
   Relatable workplace humor and a real excuse voice, but longer and the
   sync pun is softer than a concrete number.

4. **The fight**
   "I set it to monthly, but my clock and calendar had a fight, and the clock won every single minute."
   Nice personification, but vague: no consequence is shown, so it reads as a
   metaphor rather than a confession.

5. **The defiant one**
   "I didn't misfire. I just decided January deserved 43,200 chances to be read."
   The sharpest voice of the seven and very short, but it never states the
   monthly-to-minute cause; the reader has to do the 43,200-minutes-in-a-month
   math, which weakens fit in a quick pairwise read.

6. **The series**
   "Apologies — I split the monthly report into a per-minute series so nobody would miss an episode."
   Funny serialization joke, but it softens the confession into a design choice
   and shows no scale of the damage.

7. **The avalanche**
   "I meant to run once a month; instead I ran once a minute and turned the log into a January avalanche."
   Vivid image (log avalanche) and clear cause, but "avalanche" is generic
   compared with an exact count, and the rhythm is flatter than candidate 1.

## Selection

Candidate 1 wins on fit (it states the exact misreading and its exact result),
candidate 5 wins on voice alone, and the final line keeps candidate 1's
structure with candidate 5's tightness: a plain "Sorry," opener, the misreading
stated outright, the 43,200 count, and the "before lunch" punchline. It reads
in one breath, explains itself without arithmetic, and lands a concrete joke.

## Revision log (v1 -> final)

- v1: "My mistake — I read 'monthly' as 'every minute,' so I sent January's report 43,200 times before lunch." (102 characters, verified by running main.ts and counting output/entry.txt)
- Final: replaced the em dash with a comma (pure ASCII, no character-count ambiguity), changed the opener to "Sorry," for a direct excuse voice, and tightened "so I sent" to "and sent" so the misreading and the flood land as one motion.
- Final: "Sorry, I read 'monthly' as 'every minute' and sent January's report 43,200 times before lunch." (94 characters, pure ASCII, verified by re-running main.ts and counting output/entry.txt)

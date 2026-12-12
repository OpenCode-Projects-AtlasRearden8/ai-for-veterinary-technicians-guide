# Inventory and Scheduling: Using the Gaps You Already Have

Inventory and scheduling look like two different jobs. In a busy clinic, they are the same job. The reason a shelf runs empty is often the same reason a callback gets forgotten: nobody had a written place to put the information, and nobody had a small block of time to act on it.

This chapter is about building a simple system for both, using the five-minute gaps between appointments instead of waiting for a free afternoon that never comes.

> **Education only.** This chapter teaches organization and workflow. It does not provide medical, regulatory, or business advice. Follow your clinic's inventory, storage, and scheduling policies. When a decision affects patient care, ask your veterinarian or practice manager.

## Why these two jobs belong together

A clinic day is full of small gaps. A no-show opens ten minutes. A doctor is on the phone for five. A procedure runs long for eight. Those gaps are usually lost to scrolling or hallway conversation, not because people are lazy, but because there is no ready answer to "What could I do right now?"

Inventory and scheduling tasks are perfect for gaps because they are made of small, bounded actions: count one shelf, add three items to a reorder list, call one client, print two handouts.

The system has three parts:

1. **A count sheet** that tells you what you have.
2. **A reorder list** that tells you what to buy.
3. **A task bank** that tells you what to do in a gap.

Everything else is detail.

## Inventory basics in plain language

You do not need a finance degree. You need five terms.

**Item.** The thing you count. "Size medium exam gloves" is an item. "Gloves" is too broad.

**Unit.** How you count it. A box, a bottle, a case, a bag. Be consistent, or your numbers will not mean anything.

**Par level.** The minimum quantity you want on hand before you reorder. Par is a floor, not a target.

**Reorder point.** The quantity at which you place an order. It is usually par plus expected usage during the lead time.

**Lead time.** How long it takes from placing an order to having the item on the shelf. If your supplier takes a week, your reorder point must cover a week of use.

A simple formula helps:

```text
Reorder point = (average daily use × lead time in days) + safety stock
```

Safety stock is a buffer for busy days, delayed deliveries, and weird weeks. You do not need a perfect number. Start with a reasonable buffer and adjust after two or three cycles.

### An example

Suppose the clinic uses about two boxes of medium exam gloves per day. The supplier takes five days. You want a two-day buffer.

```text
Reorder point = (2 boxes/day × 5 days) + (2 boxes/day × 2 days)
Reorder point = 10 + 4 = 14 boxes
```

When the count drops to fourteen boxes, it is time to order. If you wait until you have two boxes left, you have already run out before the delivery arrives.

This is arithmetic, not medicine. If your clinic already has par levels, use them. The formula is there to help you understand why the number exists.

## Setting par levels without overthinking it

Start with the items that actually cause problems: the ones that run out, the ones that get over-ordered, and the ones that expire before they are used.

For each item, write down:

- The item name and unit.
- The current count.
- The average weekly use, even if it is a rough estimate.
- The lead time.
- The par level.
- The reorder point.
- Where it is stored.

Do not try to do every item in one sitting. Pick one shelf or one category. Exam room supplies first, then treatment, then pharmacy, then office. A small, finished section is better than a perfect plan for the whole clinic.

### A simple count sheet

| Item | Unit | Count | Par | Reorder point | Lead time | Location | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Exam gloves, medium | box | 9 | 10 | 14 | 5 days | Treatment closet | Order this week |
| Gauze rolls | roll | 22 | 12 | 18 | 5 days | Treatment drawer | Fine |
| Alcohol wipes | box | 4 | 6 | 9 | 7 days | Exam room 2 | Check expiry |

The table is intentionally simple. You can keep it on paper, in a spreadsheet, or in a shared file. The important part is that the count and the par level live in the same row.

## Count without disrupting appointments

Counting the whole clinic at once is a project. Counting one shelf is a task. Use the task version.

**The one-shelf rule.** Count one shelf, one drawer, or one bin. Write the numbers down before you walk away. Do not try to remember them.

**Count front to back.** Pull items forward and count what is behind them. This prevents the "looks full" mistake.

**Count unopened units first.** Then note open units separately. A half-used bottle is not a full bottle.

**Check dates while you are there.** If something is close to expiry, note it. Follow your clinic's policy for rotation and disposal. Do not decide on your own to use or discard a medical product outside policy.

**Write the date and your initials.** A count without a date is a rumor.

**Do not recount the same shelf twice in one day** unless something changed. Trust the sheet and move on.

## The reorder list

The reorder list is where counts become action. It should be short and current.

A useful reorder list has four columns:

| Item | Quantity to order | Reason | Status |
| --- | --- | --- | --- |
| Exam gloves, medium | 10 boxes | Below reorder point | Sent |
| Alcohol wipes | 6 boxes | Below par | Pending approval |
| Gauze rolls | 0 | Count is fine | Not needed |

Keep only the items that need action. A list with every item in the clinic is not a reorder list; it is an inventory.

Before you send an order, check with whoever approves purchases in your clinic. The reorder list tells you what is low. It does not authorize you to spend money.

### A five-minute reorder review

Once a week, or once per order cycle, spend five minutes on the list:

1. Remove items that were already ordered.
2. Add items that dropped below par since the last count.
3. Check quantities against the supplier's pack size. A "box" in your count sheet may be a "case" on the order form.
4. Confirm the delivery day with the person who receives orders.
5. Save or print the final list.

That is enough. The goal is a boring, predictable order, not a perfect forecast.

## ABC thinking for supplies

Not every item deserves the same attention. A simple ABC view helps you focus.

**A items.** High use or high cost. These are the items that stop work if they run out, or that tie up a lot of money. Count them often and watch them closely.

**B items.** Moderate use and cost. Count them on a regular schedule, such as weekly or biweekly.

**C items.** Low use or low cost. Count them less often, but do not ignore expiry dates.

You do not need to label everything. Just ask, "If this ran out today, what would happen?" Items that would stop a procedure are A items. Items that would be mildly annoying are C items.

## Receiving and storage

A count sheet only works if the items land where the sheet says they are.

When a delivery arrives, check it against the order. Note short shipments and damaged items the same day. Put items away in their labeled location, not in the first open space. Rotate stock so older items are used first, following your clinic's policy.

If your clinic uses a stock rotation rule, write it on the shelf label. A simple "new in back" note prevents a lot of waste.

Do not store medical supplies in unapproved areas. Temperature, light, and moisture can matter. When in doubt, ask your practice manager.

## Expiry dates without anxiety

Expiry checks are easier when they are small and frequent.

**Check one shelf at a time.** Look at dates while you count. Note anything that is close to expiry.

**Use a date window.** Ask your clinic what "close to expiry" means for each product. Write the window on the count sheet so everyone uses the same definition.

**Follow the clinic's policy.** Do not use, discard, or donate medical products on your own judgment. Report the item to the person responsible and let them decide.

**Record what you found.** A note like "two boxes expire in June, flagged to manager" is enough.

## How AI can help with inventory

AI can organize and summarize. It cannot count shelves or know your clinic's purchasing rules.

**Good uses:**

- Turn a raw count list into a table with columns for par and reorder point.
- Group items by storage location so a count route makes sense.
- Draft a polite message to a supplier about a short shipment.
- Summarize a week of count notes into a short reorder list.
- Create a checklist for a monthly expiry sweep.

**Bad uses:**

- Asking AI to guess how much your clinic uses.
- Letting AI place an order or set a par level without a human check.
- Pasting supplier pricing or contract terms into a public tool.
- Uploading a count sheet that contains patient or staff information.
- Treating an AI-generated quantity as approved.

A safe prompt is: "Here is a list of items with current counts, par levels, and reorder points that I have already supplied. Tell me which items are at or below the reorder point. Do not change the numbers or add items." The tool is sorting, not deciding.

## Scheduling: find the gaps

Scheduling is not only the appointment book. It is also the plan for the time between appointments.

Start by mapping a normal day. Write the appointment blocks and the fixed tasks: opening, rounds, treatments, lunch, closing. Then mark the gaps. Even a ten-minute gap is useful if you know what fits in it.

### The task bank

A task bank is a list of small jobs sorted by how long they take. When a gap appears, you pick from the list instead of wondering what to do.

**Five-minute tasks:**

- Add one CE entry.
- Print two handouts.
- Count one shelf.
- Add low items to the reorder list.
- Wipe down a common area.
- Check the callback list.

**Ten-minute tasks:**

- Call one client with a callback.
- Update the count sheet for one category.
- File certificates.
- Restock one exam room.
- Review tomorrow's schedule for gaps.

**Twenty-minute tasks:**

- Do the weekly CE review.
- Do the weekly reorder review.
- Draft one handout for review.
- Organize one shelf.
- Plan next week's task blocks.

Keep the task bank where you can see it. A note on your phone, an index card in your pocket, or a shared document all work. The point is to remove the "what now?" decision.

## Callbacks without a scavenger hunt

Callbacks are easy to lose because they depend on memory. Give them a home.

**Write the callback the same day.** Include the client's contact method, the reason for the call, who asked for it, and the deadline. Keep it in the clinic's approved system, not a personal notebook, if it contains client information.

**Use a callback list.** A simple list with "due today," "due this week," and "waiting on veterinarian" is enough.

**Batch similar calls.** If you have three routine callbacks, do them in one ten-minute block. Batch by type, not by urgency, unless a call is urgent.

**Log the outcome.** "Reached, doing well" or "left message, try tomorrow" is enough. The log protects you and helps the next person.

**Do not put client details into an AI tool.** If you use AI to draft a call script, use a general scenario, not a real client.

## A sample day with gaps

Here is a fictional day to show the shape.

```text
8:00  Opening tasks
8:30  Appointments
10:10 Gap (10 min): count exam room 1, add two items to reorder list
10:20  Appointments
12:00 Lunch
12:30 Gap (15 min): two routine callbacks
12:45 Appointments
2:30  Gap (5 min): add CE entry from yesterday
2:35  Appointments
4:15  Gap (20 min): weekly reorder review
4:35  Closing tasks
```

The day is not perfectly efficient. It does not need to be. It needs to be honest about where the small blocks are and what fits in them.

## Handoff notes that help the next person

A handoff note is a short summary of what is pending. It is not a novel.

Include:

- What is pending and why.
- Who is responsible.
- The deadline.
- What has already been tried.
- Where the information lives.

Example: "Callback to the Rivera family about the dental recheck: veterinarian wants a call after 2 p.m. Not reached at 11 a.m.; try again after 3. Note is in the callback folder."

Do not include more client detail than necessary. Use the clinic's approved system for anything identifiable.

## Weekly and monthly routines

**Weekly (twenty minutes).**

- Review counts and reorder list.
- Plan gaps for the coming week.
- Clear the callback list or reassign items.
- Check handouts waiting for review.

**Monthly (thirty minutes).**

- Do a fuller count of A items.
- Review expiry dates on one category.
- Check par levels against actual use.
- Update the task bank with anything that keeps getting missed.

**Quarterly (one hour).**

- Review the whole inventory structure.
- Archive old reorder lists.
- Check that storage locations still match the labels.
- Ask the team what runs out or gets over-ordered.

## When the day falls apart

Some days do not have gaps. An emergency comes in, two procedures run long, and the schedule is a wall. On those days, the system should bend, not break.

**Protect the minimum.** Do the tasks that prevent tomorrow from being worse: note the low items, write down the callback you could not make, and put the unfinished task back in the bank. Three minutes of capture is enough.

**Do not start a big project in a tiny gap.** If you have five minutes, count one shelf. Do not reorganize the whole closet. A half-finished project creates confusion for the next person.

**Hand off clearly.** If you leave with a task unfinished, write one line for the next shift. "Alcohol wipes below par; order list updated but not sent" is enough.

**Do not skip the privacy rule because you are rushed.** A rushed prompt with a client's name is still a privacy problem. If you do not have time to de-identify, do not use the tool.

**Reset the next morning.** Spend the first five minutes of the next shift clearing the notes from the bad day. Do not let a bad Tuesday become a bad week.

A system that only works on calm days is not a system. It is a fair-weather habit. The point of the task bank and the one-line handoff is to keep the important things from disappearing when the day gets loud.

## A team agreement for shared supplies

Inventory is a team sport, even when one person does most of the counting. A short agreement prevents the two most common problems: someone uses the last of an item without telling anyone, and someone orders a duplicate because they did not see the list.

The agreement can be five sentences:

1. If you open the last box, write it on the whiteboard or the shared low-stock list.
2. If you take the last item from a shelf, move the shelf label to the reorder list.
3. The reorder list is reviewed on [day] before orders are sent.
4. New stock goes behind old stock, following clinic policy.
5. Expiry concerns go to [role], not in the trash.

Post it where supplies are stored. Five sentences are easier to follow than a policy manual nobody reads.

If your clinic already has a policy, use it. This agreement is a supplement for the daily habits the policy does not spell out.

## Working with the tools you already have

You do not need inventory software to start. A clipboard, a spreadsheet, and a shared note can carry a small clinic a long way.

**Paper.** Fast, offline, and easy to carry. The downside is that paper gets lost. Keep a designated clipboard and a designated home for it.

**A spreadsheet.** Good for totals and sorting. Keep the column names stable so formulas do not break. Save a copy before big changes.

**A shared note.** Good for low-stock lists and callbacks. Check that it is an approved place for the information you are putting there.

**A whiteboard.** Good for today's low-stock items and pending callbacks. It is not a permanent record, so move anything important to the real list by the end of the shift.

The best tool is the one people actually update. A perfect system that lives only in one person's head is not a system.

## Common mistakes

**Mistake: Counting everything at once.** Fix: count one shelf at a time.

**Mistake: Setting par levels once and never reviewing them.** Fix: check par against real use every quarter.

**Mistake: Ordering without approval.** Fix: use the reorder list and follow the clinic's purchasing process.

**Mistake: Keeping client callbacks in a personal notebook.** Fix: use the clinic's approved system.

**Mistake: Treating a gap as too short to matter.** Fix: keep a five-minute task bank.

**Mistake: Letting AI guess quantities.** Fix: supply the numbers and ask it only to sort or summarize.

**Mistake: Ignoring expiry dates until the shelf is full.** Fix: check dates during counts and follow clinic policy.

## Printables

Use `../site/printables/ce-tracker.html` for CE and the handout template for client education. For inventory, copy the count-sheet and reorder-list tables from this chapter into a notebook or spreadsheet. A plain printed table is enough.

## Checklist

- [ ] I picked one shelf or category to start with.
- [ ] I wrote down item, unit, count, par, reorder point, lead time, and location.
- [ ] I counted one shelf and dated the sheet.
- [ ] I built a reorder list with quantities and status.
- [ ] I know who approves purchases.
- [ ] I made a five-minute task bank.
- [ ] I mapped tomorrow's gaps.
- [ ] I have a callback list in an approved system.
- [ ] I put weekly and monthly reviews on the calendar.

Next: [Privacy and Verification](05-privacy-verification.md).

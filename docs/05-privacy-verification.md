# Privacy and Verification: The Two Habits That Make AI Safe

You can use AI for clinic work without becoming a privacy expert. You need two habits.

The first is **de-identification**: removing details that could identify a client, a patient, or a coworker before you type.

The second is **verification**: checking every medical or regulatory claim against a person or an official source before it reaches a client or a file.

Everything else in this manual rests on those two habits. This chapter explains them in practical terms.

> **Education only.** This chapter teaches privacy and verification habits. It is not legal advice and does not replace your clinic's privacy policy, your state board's rules, or your employer's training. When the two conflict, follow your clinic and the law.

## Why privacy matters in a veterinary clinic

Clients trust the clinic with information about their pets, their schedules, their finances, and sometimes their personal lives. That trust is part of the job.

A privacy mistake can look small. You paste a paragraph into a chat tool to make it clearer, and the paragraph contains a pet's name and a phone number. The tool stores the conversation. The information is now outside the clinic's control.

You do not have to be reckless to make this mistake. You only have to be in a hurry.

The habit that prevents it is simple: **describe the situation, not the person.**

## What counts as identifiable information

Identifiable information is any detail that could point to a specific client, patient, or coworker, alone or combined with other details.

Common examples:

- Names of clients, pets, or coworkers.
- Addresses, phone numbers, email addresses, or social media handles.
- Medical record numbers, microchip numbers, or invoice numbers.
- Exact dates of birth, visits, or procedures when combined with other details.
- Photos of pets or people, especially with visible identifiers.
- Rare conditions, rare breeds, or unusual circumstances that make a case recognizable.
- Staff schedules, performance notes, or salary information.
- Clinic financial data, passwords, or access codes.

A detail that seems harmless can become identifying when combined with another detail. "The golden retriever with the seizure disorder who came in Tuesday" may be unique in a small town.

## The de-identification ladder

Think of de-identification as a ladder. Climb as high as the task allows.

**Level 0: Raw.** Names, numbers, dates, and details. Never paste this into a public AI tool.

**Level 1: Remove direct identifiers.** Take out names, phone numbers, addresses, record numbers, and exact dates. Replace them with general labels: "the client," "the patient," "last week."

**Level 2: Generalize the patient.** Replace the specific animal with a general description: "an adult medium-breed dog," "a senior cat," "a young rabbit." Keep only what the task needs.

**Level 3: Generalize the situation.** Describe the workflow rather than the case. Instead of "the dog with the ear infection," write "a routine ear-related discharge conversation." The task is usually about language or structure, not the specific case.

**Level 4: Invent a parallel example.** If the task truly needs detail, create a fictional example that resembles the real one but shares no identifiers. Use it for the prompt and keep the real details out entirely.

Most drafting tasks only need Level 2 or Level 3. If a task seems to need Level 0, ask why. Often the answer is that you are trying to get AI to make a medical decision, which is exactly what you should not do.

## Safe and unsafe prompts

The difference is usually the amount of detail, not the topic.

| Unsafe prompt | Safer prompt |
| --- | --- |
| "Rewrite this handout for Bella, the Smith family's 8-year-old beagle with diabetes." | "Rewrite this clinic-approved handout about a general chronic condition at a sixth-grade reading level." |
| "My 2 p.m. client, Jane Doe, wants to know if the lump is cancer." | Do not ask AI this at all. Route the question to the veterinarian. |
| "Here is the schedule for Dr. Lee's Tuesday shift. Summarize it." | "Here is a fictional schedule with names removed. Suggest a template for a shift handoff." |
| "Summarize this invoice for account 44821." | "Here is a list of supply items with quantities only. Group them by storage area." |

Notice that the safer prompt often changes the task. That is fine. The goal is not to sneak the same information past the tool. The goal is to do the work without exposing anyone.

## Clinic policy comes first

Your clinic may have rules about which AI tools are allowed, what data can be entered, and whether prompts are retained. Follow those rules even if this manual suggests something different.

If your clinic has no policy, ask before you use AI with anything work-related. Until you have an answer, use only completely fictional or fully de-identified examples.

Write down the answer and the date. A short note like "Manager confirmed on March 4 that de-identified drafting is allowed; client identifiers are not" is useful if the question comes up again.

## Choosing a tool with privacy in mind

Not all AI tools handle data the same way. You do not need to be an engineer to ask good questions.

**Is it approved?** Start here. An approved tool has been reviewed by someone at your clinic.

**Does it store prompts?** Many chat tools keep a history. Some let you turn history off. Ask before you assume.

**Is it training on your data?** Some consumer tools use conversations to improve models. Clinic data should not be part of that.

**Can you delete the conversation?** If you cannot delete it, treat the tool as a permanent record.

**Does it run locally?** A local tool processes text on your own computer and does not send it to a company. That can be a good fit for sensitive work, but it still needs verification and clinic approval.

**Does it need an account with your real name?** That is not automatically bad, but it means the conversation may be tied to you. Be deliberate about what you type.

When in doubt, use the least data necessary and the most approved tool available.

## Chat history is still data

A common mistake is to focus on the prompt and forget the history. If you paste a client's name into a chat window, the name may live in your account history, in a shared device's history, or in a backup.

A few habits help:

- Clear the conversation when you are done if the tool allows it.
- Do not use a shared clinic computer for personal AI accounts with work data.
- Do not leave a sensitive prompt open on a screen.
- Do not screenshot a prompt with identifiers and save it to a shared folder.
- Treat exported chat logs like any other clinic record.

If you would not leave the information on the break room table, do not leave it in a chat history.

## Photos and screenshots

Photos deserve their own warning. A photo of a patient can include a collar tag, a chart, a computer screen, or a person's reflection. A screenshot can include a name in the corner.

Before you use a photo or screenshot with any tool, crop it, blur identifying details, and confirm that the tool and your clinic allow it. When in doubt, do not use the image. Describe the situation in words instead.

## The privacy checklist

Print the checklist from `../site/printables/privacy-checklist.html` and keep it near your workstation. Run it before any work-related prompt.

The short version:

- [ ] No client, patient, or coworker names.
- [ ] No contact details, record numbers, or exact dates.
- [ ] No photos or screenshots with identifiers.
- [ ] The patient is described in general terms.
- [ ] The task is language, structure, or organization, not a medical decision.
- [ ] The tool is approved or the data is fully fictional.
- [ ] The conversation will be cleared or handled per clinic policy.

If you cannot check every box, stop and rewrite the prompt.

## Verification: the second habit

Privacy protects people. Verification protects patients and your clinic's credibility.

A fluent answer is not evidence. AI can produce a confident, well-formatted, completely wrong statement. It can also produce a correct statement that is outdated or does not apply to the species in front of you.

Verification means you can point to the source of every important claim. If you cannot, the claim does not go out.

## Types of claims and where to check them

Different claims need different sources.

**Medical facts.** Check with your veterinarian and the clinic's approved references. For general professional guidance, use AVMA or AAHA. For public health topics, use CDC. For product and regulatory topics, use FDA. For product-specific details, use the manufacturer's label or prescribing information.

**Regulatory requirements.** Check your state veterinary board or credentialing body. Do not rely on AI, a coworker's memory, or a social media post. Date your note.

**Clinic-specific rules.** Check your clinic's policy, your practice manager, or your medical director. AI does not know your clinic.

**Inventory and scheduling facts.** Check the count sheet, the appointment book, and the person who owns the process. AI can organize the numbers, but it cannot know them.

**Legal or financial questions.** Ask the appropriate professional. This manual does not cover them.

## The two-source habit

For anything that matters, use two sources. The first can be the clinic's approved material. The second can be an official source or your veterinarian.

If the two sources disagree, do not pick the one you like better. Stop and ask. A disagreement is a signal that the topic needs a human decision.

For low-stakes wording, one approved source is enough. For medical claims, two is the minimum. For a new handout, the veterinarian's review is the final source.

## Using official sources well

Official sources are useful, but they are not magic. A few habits make them easier to use.

**Go to the source, not a summary.** If a search result quotes a guideline, open the original page.

**Check the date.** A page from 2015 may still be current, or it may be outdated. Look for a review date.

**Check the scope.** A guideline for dogs may not apply to cats. A human health source may not apply to animals. A general article may not apply to your clinic's protocols.

**Check the audience.** A page written for veterinarians may use language that is not appropriate for clients without translation.

**Save what you used.** Put the link and the date in the handout file or the review notes. Future you will not remember which page you checked.

**Do not cite a source you did not read.** A citation is a promise that you checked.

## Spotting likely AI errors

You do not need to catch every error. You need to catch the ones that would hurt someone.

**Invented citations.** AI may produce a plausible-looking reference that does not exist. Search for the exact title. If you cannot find it, do not use it.

**Made-up numbers.** Doses, timelines, and statistics are common failure points. Treat every number as unverified until you check it.

**Species mix-ups.** A draft may assume a dog when you asked about a cat. Read for species-specific words.

**Outdated guidance.** A model's training data has a cutoff. Guidance may have changed. Check the current official source.

**Confident vagueness.** Phrases like "studies show" without a source are a warning sign. Ask, "Which studies?" If there is no answer, do not use the claim.

**Blended advice.** The tool may mix general education with a treatment recommendation. Remove the recommendation and route the question to the veterinarian.

**Over-specific detail.** If a draft contains a detail you did not supply, ask where it came from. It may be invented.

## Scripts for uncertainty

You will not always know. Say so.

**To a client:** "I want to give you the right answer, so let me check with the veterinarian and get back to you today."

**To a coworker:** "I am not sure that is current. Can we check the clinic's approved source before we use it?"

**To a manager:** "I found a handout that may be out of date. Can you confirm the current version before I print it?"

**To yourself:** "If I cannot name the source, I do not use the claim."

These scripts are short on purpose. They work when you are tired.

## If something goes wrong

Mistakes happen. What matters is what you do next.

**If you paste identifiable information into an unapproved tool:** stop, do not paste more, delete the conversation if you can, and tell your supervisor or privacy contact. Do not hide it. A fast report is better than a slow discovery.

**If you are not sure whether something is a problem:** ask. A question is cheaper than a breach.

**If a client handout contains an error:** stop using it, tell the reviewer, correct the file, and replace the printed copies. Note what happened so the team can prevent it.

**If a coworker shares a client's information in a personal tool:** do not spread it. Tell them the clinic rule and point them to the approved process.

**If you feel pressured to skip verification:** say, "I am not comfortable sending this without a check." You are allowed to protect the clinic and the client.

## Working with coworkers

Privacy is a team habit. A few small norms help.

- Agree on where approved handouts and count sheets live.
- Agree on who can approve a handout.
- Agree on how to flag a low-stock item.
- Agree on what goes in the review tray.
- Do not forward a client's message to a personal account to "work on it later."
- Do not use a personal AI account for clinic work unless your clinic approves it.

A short team conversation prevents most of the problems this chapter describes.

## Three rewrites you can practice

De-identification is easier with a pattern. Practice these three rewrites until they feel automatic.

**Rewrite 1: The handout request.**

Raw: "Make a handout for Max, the Jones family's 10-year-old lab mix, who was diagnosed with arthritis today."

Rewritten: "I am adapting our clinic-approved handout about a general chronic joint condition for a senior dog. Rewrite the approved text at a sixth-grade reading level. Do not add medical facts."

What changed: the name, the family, the breed, the age, and the diagnosis all came out. The task, plain-language rewriting, stayed.

**Rewrite 2: The callback note.**

Raw: "Draft a callback script for Mrs. Patel about Buddy's bloodwork results."

Rewritten: "Draft a short, neutral phone script for a routine follow-up call asking a client to schedule a discussion about results. Do not include medical details or advice."

What changed: the client, the patient, and the specific results came out. The script is generic enough to adapt.

**Rewrite 3: The schedule summary.**

Raw: "Summarize Dr. Nguyen's Thursday schedule with patient names and procedures."

Rewritten: "Here is a fictional schedule with times and appointment types only. Suggest a format for a shift handoff that highlights gaps and pending tasks."

What changed: the doctor, the names, and the real procedures came out. The task, formatting a handoff, stayed.

If a rewrite removes so much that the task no longer makes sense, that is useful information. It often means the real task requires a human decision, not a draft.

## A privacy-first prompt template

When you are unsure how to phrase something, start with a template like this:

```text
Task: [what you want, such as rewrite, outline, sort, or summarize]
Input: [de-identified notes or a fictional example]
Limits: Do not add medical facts, diagnoses, treatments, doses, or citations.
Output: [the format you want]
```

A filled-in example:

```text
Task: Rewrite the following approved paragraph at a sixth-grade reading level.
Input: "The patient may experience lethargy and reduced appetite following the visit."
Limits: Do not add medical facts, diagnoses, treatments, doses, or citations.
Output: One short paragraph under 60 words.
```

The template does two jobs. It keeps the request specific, and it reminds you to state the boundary every time.

## Keep a verification note

A verification note is a short record of what you checked. It does not need to be formal. A line at the bottom of a draft is enough:

```text
Checked against: clinic wellness handout (approved 2026-01-10)
Medical review: Dr. [name], 2026-02-02
External source: [organization] page, checked 2026-02-02
Open questions: timing statement in section 2
```

Why bother? Because memory fades. In six months, you will not remember which sentence you checked or who approved it. The note answers that question and makes the next review faster.

For regulatory questions, the note is even more important. Write down the page you checked, the date, and the exact answer. If the board's guidance changes, you will know what you were working from.

## When the tool changes or the policy updates

AI tools change quickly. Features appear, settings move, and privacy terms are updated. Your clinic policy may change too.

A few habits keep you current without becoming a full-time researcher:

- Re-read the clinic's policy when a new tool is introduced.
- Check the privacy settings after a major update.
- Ask whether the approved-tool list has changed at your next team meeting.
- Re-run the privacy checklist if you switch devices or accounts.
- Keep your verification notes even when the tool changes. The source of truth is the clinic's approved material, not the chat window.

You do not need to track every product announcement. You need to know what is approved, what data goes in, and who to ask when something changes.

## Common mistakes

**Mistake: Thinking de-identification means changing the name.** Fix: remove names, dates, numbers, and rare details, then generalize the situation.

**Mistake: Assuming a tool is private because it feels private.** Fix: check the policy and the settings.

**Mistake: Trusting a fluent answer.** Fix: verify every medical and regulatory claim.

**Mistake: Using AI to answer a client's medical question.** Fix: route it to the veterinarian.

**Mistake: Keeping a sensitive prompt in chat history.** Fix: clear it or follow clinic policy.

**Mistake: Citing a source you did not read.** Fix: open the source and check the date and scope.

**Mistake: Hiding a mistake.** Fix: report it early and help fix it.

## Checklist

- [ ] I know my clinic's AI and privacy rules.
- [ ] I have the printable privacy checklist at my workstation.
- [ ] I can de-identify a prompt without losing the task.
- [ ] I know which tool is approved for work.
- [ ] I check medical claims with my veterinarian and an official source.
- [ ] I check regulatory claims with the board.
- [ ] I do not use AI to answer client medical questions.
- [ ] I clear or handle chat history per policy.
- [ ] I know who to tell if something goes wrong.

Next: [Using the Printables](06-printables.md).

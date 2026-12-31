# Feature ideas

Ideas that support the goal in [GOAL.md](GOAL.md), most useful first. Built ones are marked as done.

| Done | # | Feature | How it helps the goal | Size |
| --- | --- | --- | --- | --- |
| [x] | 1 | **Today page** | Shows everything I did today across all habits, so I can answer my end-of-day question in one place | Medium |
| [x] | 2 | **Goal for each habit** | Shows my goal at the top of the habit, so I know what I'm rating Impact against | Small |
| [ ] | 3 | **Rate later list** | Collects today's unrated items, so I can rate them all at the end of the day | Small, once 1 exists |
| [ ] | 4 | **Weekly review** | Shows my highest-impact items and the habits I didn't touch this week | Medium |
| [ ] | 5 | **What helps most** | Shows the average Impact for each activity type, such as "Shooting 4.5, Dribbling 2.8" | Medium |
| [ ] | 6 | **"Why did it help?"** | Adds a short, optional line next to the Impact rating, to make me think a little deeper | Small |
| [ ] | 7 | **Quick add** | Adds a note or activity to any habit from the home page, so I record more often | Medium |
| [x] | 8 | **Remaining habits reminder** | Asks about the habits with nothing recorded today, so I don't overlook them while focusing on one | Small |

## Suggested order

1. **Rate later list**, on the Today page.
2. **Move the older habits to the shared tables** (`HabitNotes` and `HabitActivities`). This isn't a feature, but it makes the code simpler. Books and book notes keep their own tables.
3. **Weekly review** and **What helps most**, after a few weeks of rated items. Before that, they won't have enough to show.

"Why did it help?" and Quick add can be built at any time.

## Not planned

- **Streaks and badges.** They reward opening the app every day, not doing things that really help.

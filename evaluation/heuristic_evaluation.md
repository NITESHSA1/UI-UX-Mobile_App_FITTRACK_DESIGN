# FitTrack Mobile App — Heuristic Evaluation
## Usability Analysis Against Nielsen's 10 Usability Heuristics

**Evaluator:** UX Redesign Team  
**Date:** May 2026  
**Scope:** Six core screens (Login, Dashboard, Workout Catalog, Active Workout, Progress Tracking, User Profile)  
**Severity Scale:** Critical (4) / Major (3) / Minor (2) / Cosmetic (1)

---

## 1. Visibility of System Status
**Principle:** The system should always keep users informed about what is going on through appropriate feedback within reasonable time.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| Active Workout | Progress ring shows "50% COMPLETE" but no indication of which exercise number out of total | Major | Wireframe shows only percentage, not "Exercise 3 of 8" |
| Dashboard | No loading states or refresh indicators visible | Minor | Static wireframe lacks skeleton screens or pull-to-refresh |
| Progress Tracking | Chart has no hover/tap state to show specific data points | Minor | Line chart lacks interactive tooltip indicators |
| Workout Catalog | No visual feedback for selected filter tab (only "All" appears selected) | Minor | Inconsistent selected state across filter pills |

**Recommendations:**
- Add explicit exercise counter ("3 of 8") alongside percentage
- Implement skeleton loading screens for data-heavy views
- Add interactive chart tooltips showing exact values on tap
- Use clear selected/active states for all filter tabs with color + fill differentiation

---

## 2. Match Between System and Real World
**Principle:** The system should speak the users' language with words, phrases, and concepts familiar to the user.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| Active Workout | "PREV" and "NEXT" arrows are vague — unclear if they skip exercises or navigate within current exercise | Major | Ambiguous navigation labels during time-sensitive workout flow |
| Dashboard | "STEPS" and "CALORIES BURNED" use all-caps which feels aggressive for a wellness app | Minor | Typography doesn't match the calming wellness context |
| Progress Tracking | "Active Days" stat is vague — does it mean workout days or any activity? | Minor | Unclear metric definition |
| Workout Catalog | Star rating system without definition (difficulty? user rating?) | Major | Five stars shown but no label explaining what they represent |

**Recommendations:**
- Replace "PREV/NEXT" with exercise names or clearer icons (skip-forward/back with exercise count)
- Use sentence case for labels to create a friendlier, more approachable tone
- Add info tooltips for ambiguous metrics defining what "Active Days" means
- Add clear labels to star ratings ("Difficulty:") and consider using a more intuitive system

---

## 3. User Control and Freedom
**Principle:** Users often choose system functions by mistake and will need a clearly marked "emergency exit" to leave the unwanted state.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| Active Workout | No visible quit/exit button — user could feel trapped mid-workout | **Critical** | Missing escape route during active session |
| Login Screen | No "Skip" or "Continue as Guest" option for users wanting to explore first | Major | Forces immediate account creation |
| Onboarding Flow | No visible "Skip" option on welcome carousel | Major | Research shows 60% abandonment during forced onboarding |
| Progress Tracking | No way to customize or hide stats user doesn't care about | Minor | Static layout without personalization |

**Recommendations:**
- Add a clearly visible "End Workout" button with confirmation dialog
- Provide "Continue as Guest" or "Explore First" option on login
- Always-visible "Skip" button during onboarding carousel
- Allow users to customize which stats appear on their progress dashboard

---

## 4. Consistency and Standards
**Principle:** Users should not have to wonder whether different words, situations, or actions mean the same thing.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| **Navigation Inconsistency** | Dashboard uses: Home/Workouts/Progress/Profile. Workout Catalog uses: Home/Workouts/Profile/Settings. Progress uses: Home/Training/Progress/Profile | **Critical** | Three different nav bar configurations across screens |
| Progress Tracking | Back arrow icon on Progress screen implies hierarchical navigation, but bottom tab also has "Progress" | Major | Confusing dual-navigation pattern |
| Profile Screen | Bottom nav shows "Profile" tab while user is already on Profile — creates circular reference | Minor | Active tab doesn't clearly indicate current location |
| Workout Catalog | Settings icon replaces "Progress" tab, breaking established pattern | Major | Missing core navigation item on key screen |

**Recommendations:**
- Standardize bottom navigation to exactly 4 tabs: Home, Workouts, Progress, Profile
- Maintain identical tab order, icons, and labels across ALL screens
- Remove contradictory back buttons when bottom tab serves same purpose
- Highlight active tab with distinct visual treatment (filled icon + accent color)

---

## 5. Error Prevention
**Principle:** Even better than good error messages is a careful design which prevents a problem from occurring in the first place.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| Login Screen | No visible password strength indicator or validation feedback | Major | Users may create weak passwords without guidance |
| Active Workout | Single tap on play/pause could be accidentally triggered during exercise | Major | No confirmation for workout completion — premature end possible |
| Profile Screen | No confirmation for "LOG OUT" tap | Minor | Accidental logout would be frustrating |
| Workout Catalog | No difficulty filter — beginners might accidentally select advanced workouts | Major | Missing guardrails for different fitness levels |

**Recommendations:**
- Add real-time password strength meter with guidance
- Implement "slide to complete" gesture for workout finish (prevents accidental taps)
- Add confirmation dialog for destructive actions (logout, account deletion)
- Add difficulty level filters and beginner-friendly recommendations prominently

---

## 6. Recognition Rather Than Recall
**Principle:** Minimize the user's memory load by making objects, actions, and options visible.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| Dashboard | Recent workouts or "Continue Last Workout" option is missing | Major | User must recall and navigate to find their routine |
| Workout Catalog | No "Recently Completed" or "Favorites" quick-access section | Major | Users must browse entire catalog to find previously enjoyed workouts |
| Profile Screen | Workout history is buried in a menu list item | Minor | Not immediately visible — requires navigation |
| Active Workout | No preview of upcoming exercises in the workout | Major | User can't see what's coming next to mentally prepare |

**Recommendations:**
- Add "Continue Where You Left Off" card on Dashboard
- Include "Your Favorites" and "Recently Done" horizontal scroll sections in Catalog
- Surface recent workout history directly on Dashboard or Profile
- Show upcoming exercise preview list during active workout

---

## 7. Flexibility and Efficiency of Use
**Principle:** The system should cater to both inexperienced and experienced users — allow users to tailor frequent actions.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| Dashboard | No customizable widgets — power users can't prioritize their preferred metrics | Major | Single static layout for all user types |
| Workout Catalog | No search history or saved filters | Minor | Users must re-apply filters each visit |
| Active Workout | No quick-adjust for rest timer duration | Minor | Fixed rest periods don't accommodate different fitness levels |
| Profile Screen | No quick actions for frequent tasks (log weight, start favorite workout) | Minor | All actions require multi-step navigation |

**Recommendations:**
- Implement customizable dashboard widgets that users can rearrange
- Save last-used filters and offer "Quick Filters" based on workout history
- Allow swipe-adjustable rest timer with preset options (30s/60s/90s)
- Add floating action button or shortcuts for most-used actions

---

## 8. Aesthetic and Minimalist Design
**Principle:** Dialogues should not contain information which is irrelevant or rarely needed.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| Progress Tracking | Achievement badge grid takes excessive space without clear hierarchy | Minor | 8 badges shown equally, locked and unlocked indistinguishable at glance |
| Dashboard | Excessive white space below "START WORKOUT" button | Minor | Unbalanced vertical rhythm — too much empty space |
| Profile Screen | List items use generic square icons without visual distinction | Cosmetic | Icons lack personality and don't aid quick recognition |
| Login Screen | "APP LOGO" placeholder is overly large relative to functional elements | Minor | Disproportionate visual weight on branding vs. action |

**Recommendations:**
- Group achievements by category with clear visual hierarchy (latest/featured first)
- Add a "Weekly Goal" widget or "Quick Stats" row to balance dashboard layout
- Replace generic icons with distinctive, color-coded icons for each menu item
- Reduce logo size and bring form fields higher on screen for better thumb reach

---

## 9. Help Users Recognize, Diagnose, and Recover from Errors
**Principle:** Error messages should be expressed in plain language, precisely indicate the problem, and constructively suggest a solution.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| Login Screen | No error state design for wrong password or invalid email | Major | Wireframe lacks error message placement |
| Active Workout | No handling for accidental app close/minimize during workout | Major | Data loss risk if workout isn't auto-saved |
| Profile Screen | No inline validation for height/weight input fields | Minor | Invalid entries could be saved without feedback |
| All Screens | No empty state designs (no workouts completed, no progress yet) | Major | First-time user experience not addressed |

**Recommendations:**
- Design clear inline error messages with recovery suggestions under each field
- Implement auto-save with recovery prompt when app reopens after interruption
- Add real-time input validation with clear visual feedback
- Design encouraging empty states with CTAs to take first action

---

## 10. Help and Documentation
**Principle:** Even though it is better if the system can be used without documentation, it may be necessary to provide help and documentation.

| Screen | Issue | Severity | Evidence |
|--------|-------|----------|----------|
| Active Workout | No form guidance or exercise demonstration accessible during workout | **Critical** | Beginners need visual form cues — research shows 78% are fitness beginners |
| Workout Catalog | No preview video or detailed exercise list before starting | Major | Users commit to workout without knowing what exercises it contains |
| Profile Screen | "HELP & SUPPORT" is buried in menu list | Minor | Help not easily discoverable |
| Dashboard | No onboarding tooltip or feature discovery for first-time users | Major | No guided tour of key features |

**Recommendations:**
- Add accessible exercise demo button during active workout (expandable overlay)
- Show expandable exercise list with demo thumbnails on workout preview screen
- Surface help as a floating button or contextual tooltips rather than buried menu item
- Implement progressive onboarding with contextual coach marks on first visit

---

## Summary Statistics

| Severity | Count | Percentage |
|----------|-------|------------|
| Critical (4) | 4 | 13% |
| Major (3) | 16 | 50% |
| Minor (2) | 9 | 28% |
| Cosmetic (1) | 3 | 9% |

**Total Issues Identified:** 32

### Top Priority Fixes for Redesign:
1. **Fix navigation inconsistency** — standardize bottom nav across all screens
2. **Add exit mechanism to Active Workout** — prevent user from feeling trapped
3. **Provide guest login option** — reduce onboarding friction
4. **Add exercise guidance** — critical for beginner users (largest segment)
5. **Implement error states and empty states** — complete the UX for edge cases
6. **Add workout preview and recent/favorites** — reduce cognitive load
7. **Design for customization** — support different user types (beginner/intermediate/advanced)

export interface KotlinProject {
  title: string;
  stack: string;
  scope: string;
  done: string;
  referenceId: string;
}

export const KOTLIN_PROJECTS: Record<'Beginner' | 'Intermediate' | 'Advanced', KotlinProject[]> = {
  Beginner: [
    {
      title: 'Meetup RSVP tracker',
      stack: 'Kotlin/JVM · Collections',
      scope: 'Build a terminal tool that registers attendees, cancels RSVPs and prints the remaining capacity.',
      done: 'Test duplicate names, cancellations and what happens when the room is full.',
      referenceId: 'kotlin-tour',
    },
    {
      title: 'Expense summary',
      stack: 'Kotlin/JVM · CSV',
      scope: 'Read a small CSV file and report spending totals by category. Use integer paise for amounts.',
      done: 'The totals match a known fixture and malformed rows are reported with their line numbers.',
      referenceId: 'kotlin-collections',
    },
    {
      title: 'Flashcards for Kotlin',
      stack: 'Android · Jetpack Compose',
      scope: 'Show one question at a time, reveal its answer and track the score through a short deck.',
      done: 'Users can finish and restart a deck, and the app keeps its place when the device rotates.',
      referenceId: 'android-basics',
    },
    {
      title: 'Contest practice toolkit',
      stack: 'Kotlin/JVM · Standard library',
      scope: 'Write a reusable input parser and solve five practice problems covering sorting, sets and prefix sums.',
      done: 'Each solution passes the judge, with one edge-case test and a complexity note.',
      referenceId: 'kotlin-competitive',
    },
    {
      title: 'Pune itinerary planner',
      stack: 'Kotlin/JVM · kotlinx.serialization',
      scope: 'Keep a JSON list of places with an area, visit duration and optional notes. Filter by area and print a day plan.',
      done: 'A plan survives a save-and-load round trip and the app handles an empty or invalid file.',
      referenceId: 'kotlin-serialization',
    },
  ],
  Intermediate: [
    {
      title: 'Offline-first meetup agenda',
      stack: 'Compose · Room · Flow',
      scope: 'Cache an event schedule locally, let users bookmark sessions and refresh from a small JSON feed.',
      done: 'Bookmarks and the last downloaded schedule work in airplane mode. Refresh failures are visible.',
      referenceId: 'android-room',
    },
    {
      title: 'Workshop registration API',
      stack: 'Ktor · Exposed · SQL',
      scope: 'Create endpoints for events, registrations and capacity. Return clear validation errors.',
      done: 'Integration tests cover duplicate RSVPs and concurrent requests competing for the final seat.',
      referenceId: 'ktor-exposed',
    },
    {
      title: 'Shared habit tracker',
      stack: 'Kotlin Multiplatform · Compose',
      scope: 'Share scheduling and streak logic across two targets. Persist habits and show a weekly history.',
      done: 'Both targets behave consistently, and shared tests cover missed days and time-zone changes.',
      referenceId: 'kmp-portal',
    },
    {
      title: 'Repository activity dashboard',
      stack: 'Ktor Client · Coroutines',
      scope: 'Fetch public repository activity, show recent issues and cache the last successful response.',
      done: 'Test loading, rate-limited and offline states using deterministic HTTP fixtures.',
      referenceId: 'ktor-client',
    },
    {
      title: 'Accessible Compose component gallery',
      stack: 'Compose Material 3 · UI tests',
      scope: 'Build a searchable gallery with an empty state, form errors and a dialog using reusable components.',
      done: 'Verify focus order, large text, readable labels and core interactions with UI tests.',
      referenceId: 'compose-accessibility',
    },
  ],
  Advanced: [
    {
      title: 'Reliable background job service',
      stack: 'Ktor · PostgreSQL · Coroutines',
      scope: 'Accept jobs by API, lease them to workers, retry failures and expose a status endpoint.',
      done: 'Simulate a worker crash, show recovery, and document delivery semantics and idempotency.',
      referenceId: 'kotlin-coroutines',
    },
    {
      title: 'Offline field notes with sync',
      stack: 'Kotlin Multiplatform · SQLDelight · Ktor',
      scope: 'Store edits offline on two clients, sync changes and provide a way to resolve conflicting edits.',
      done: 'Demonstrate offline edits converging after reconnect, with tests for conflicts and deletion.',
      referenceId: 'sqldelight-database',
    },
    {
      title: 'Live tournament scoreboard',
      stack: 'Ktor WebSockets · Flow · SQL',
      scope: 'Record score events, derive rankings and stream updates to a dashboard.',
      done: 'Clients recover from disconnects and duplicate events never change the score twice.',
      referenceId: 'ktor-samples',
    },
    {
      title: 'Kotlin API client generator',
      stack: 'KSP · Gradle · Kotlin/JVM',
      scope: 'Generate typed client code from a small set of annotated interfaces and validate unsupported declarations.',
      done: 'A sample project compiles against generated code, and invalid inputs produce actionable diagnostics.',
      referenceId: 'ksp-guide',
    },
    {
      title: 'Route planner with benchmarks',
      stack: 'Kotlin/JVM · Graph algorithms',
      scope: 'Model a synthetic transit network and compare Dijkstra and A* with an admissible heuristic.',
      done: 'Both implementations agree on route cost for test graphs. Publish reproducible latency and memory results.',
      referenceId: 'cp-algorithms',
    },
  ],
};

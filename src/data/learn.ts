export interface LearnTopic {
  id: string;
  order: number;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: string;
  description: string;
  keyConcepts: string[];
  officialDocUrl: string;
  videoUrl?: string;
  sampleCode: string;
  codeExplanation: string;
  exercise: {
    prompt: string;
    starterSnippet: string;
  };
}

export interface LearningPath {
  id: string;
  title: string;
  targetAudience: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  topicIds: string[];
}

export const LEARN_TOPICS: LearnTopic[] = [
  {
    id: 'fundamentals',
    order: 1,
    title: 'Kotlin Fundamentals',
    category: 'Core Language',
    difficulty: 'Beginner',
    estimatedHours: '2-3 hrs',
    description: 'Understand the syntax philosophy, JVM interoperability, the main entrypoint, and running your first Kotlin program with the modern compiler.',
    keyConcepts: ['Top-level main function', 'Standard library print/println', 'Package declarations', 'Imports and namespaces', 'Clean semicolon-free syntax'],
    officialDocUrl: 'https://kotlinlang.org/docs/basic-syntax.html',
    videoUrl: 'https://www.youtube.com/watch?v=F9UC9DY-vIU',
    sampleCode: `fun main() {
    val city = "Pune"
    println("Welcome to Kotlin User Group $city!")
}`,
    codeExplanation: 'Kotlin entry points do not require wrapping in boilerplate class declarations. Top-level functions compile directly into clean bytecode.',
    exercise: {
      prompt: 'Write a main function that prints your developer handle and current learning goal.',
      starterSnippet: `fun main() {\n    // TODO: print your greeting here\n}`,
    },
  },
  {
    id: 'variables-and-types',
    order: 2,
    title: 'Variables and Data Types',
    category: 'Core Language',
    difficulty: 'Beginner',
    estimatedHours: '3 hrs',
    description: 'Learn the strict distinction between val (immutable reference) and var (mutable), type inference, and primitive representations.',
    keyConcepts: ['val vs var immutability', 'Type inference', 'Number types (Int, Long, Float, Double)', 'Booleans and Characters', 'String templates & raw strings'],
    officialDocUrl: 'https://kotlinlang.org/docs/basic-types.html',
    sampleCode: `fun main() {
    val community = "KUG Pune"
    var attendeesCount = 120
    val isRegistrationOpen = true
    val announcement = """
        Community: $community
        Status: \${if (isRegistrationOpen) "Active" else "Closed"}
        Registered: $attendeesCount
    """.trimIndent()
    println(announcement)
}`,
    codeExplanation: 'Kotlin encourages immutability by default using val. String templates evaluate expressions inline with $ or ${expression}.',
    exercise: {
      prompt: 'Declare variables for an event ticket price (Double), member name (String), and isStudent (Boolean), then format a receipt string.',
      starterSnippet: `fun formatReceipt() {\n    val name: String = "Alex"\n    // Declare price and student discount status\n}`,
    },
  },
  {
    id: 'control-flow',
    order: 3,
    title: 'Control Flow',
    category: 'Core Language',
    difficulty: 'Beginner',
    estimatedHours: '3-4 hrs',
    description: 'Master expression-based control flow in Kotlin: if-else as expressions, exhaustive when statements, ranges, and for/while loops.',
    keyConcepts: ['if-else as an expression', 'when expressions (replacing switch)', 'Range operators (.. and until)', 'step and downTo iterations', 'Smart branch type checks'],
    officialDocUrl: 'https://kotlinlang.org/docs/control-flow.html',
    sampleCode: `fun describeExperience(years: Int): String = when (years) {
    0 -> "Exploring newcomer"
    in 1..3 -> "Junior developer"
    in 4..7 -> "Mid-level engineer"
    else -> "Senior system architect"
}

fun main() {
    println(describeExperience(2))
    for (day in 1..5) {
        println("Sprint Day $day")
    }
}`,
    codeExplanation: 'In Kotlin, when and if statements return values directly, eliminating temporary mutable variable reassignments.',
    exercise: {
      prompt: 'Write a when expression that maps HTTP status codes (200, 400, 404, 500) to human readable messages.',
      starterSnippet: `fun handleStatus(code: Int): String {\n    return when (code) {\n        // TODO: fill branches\n        else -> "Unknown"\n    }\n}`,
    },
  },
  {
    id: 'functions',
    order: 4,
    title: 'Functions & Default Arguments',
    category: 'Core Language',
    difficulty: 'Beginner',
    estimatedHours: '4 hrs',
    description: 'Explore first-class functions, single-expression bodies, named arguments, default parameter values, and vararg inputs.',
    keyConcepts: ['Default parameter values', 'Named arguments', 'Single-expression syntax', 'Unit return type', 'Varargs and spread operator'],
    officialDocUrl: 'https://kotlinlang.org/docs/functions.html',
    sampleCode: `// Single-expression function with default arguments
fun registerMember(
    name: String,
    role: String = "Member",
    city: String = "Pune"
): String = "Registered $name as $role in $city"

fun main() {
    // Calling with named arguments out of order
    val msg = registerMember(city = "Pune", name = "Prajwal")
    println(msg)
}`,
    codeExplanation: 'Default arguments eliminate the need for telescoping method overloads common in older JVM languages.',
    exercise: {
      prompt: 'Create a function calculateRegistrationFee with parameters for baseFee, isStudent (default false), and discountCode (default "").',
      starterSnippet: `fun calculateRegistrationFee(\n    baseFee: Double,\n    isStudent: Boolean = false,\n    discountCode: String = ""\n): Double {\n    TODO("Compute final fee")\n}`,
    },
  },
  {
    id: 'oop',
    order: 5,
    title: 'Object-Oriented Programming',
    category: 'Core Language',
    difficulty: 'Intermediate',
    estimatedHours: '5 hrs',
    description: 'Classes, primary constructors, data classes, sealed classes, interfaces with default implementations, and objects (singletons).',
    keyConcepts: ['Primary & secondary constructors', 'Data classes (equals, hashCode, copy)', 'Sealed classes & sealed interfaces', 'Singletons with object declaration', 'Companion objects'],
    officialDocUrl: 'https://kotlinlang.org/docs/classes.html',
    sampleCode: `// Concise data class with generated copy and equals
data class Attendee(
    val id: String,
    val name: String,
    val isConfirmed: Boolean = false
)

// Sealed interface for state modeling
sealed interface UIState {
    data object Loading : UIState
    data class Success(val attendees: List<Attendee>) : UIState
    data class Error(val message: String) : UIState
}`,
    codeExplanation: 'Data classes automatically generate structural equality, copy functions, and toString representations. Sealed hierarchies enforce compile-time exhaustive checks.',
    exercise: {
      prompt: 'Define a sealed class NetworkResult with Success, Loading, and Failure variants.',
      starterSnippet: `sealed class NetworkResult<out T> {\n    // TODO: implement subclasses\n}`,
    },
  },
  {
    id: 'collections',
    order: 6,
    title: 'Collections & Iteration',
    category: 'Standard Library',
    difficulty: 'Intermediate',
    estimatedHours: '4 hrs',
    description: 'Distinguish read-only vs mutable collections (List vs MutableList, Map, Set) and leverage idiomatic transformations.',
    keyConcepts: ['Read-only vs Mutable interfaces', 'filter, map, flatMap, reduce, fold', 'groupBy, associateBy, partition', 'Sequences for lazy evaluation', 'Collection builders'],
    officialDocUrl: 'https://kotlinlang.org/docs/collections-overview.html',
    sampleCode: `fun main() {
    val members = listOf("Viraj", "Prajwal", "Anubhav", "Aditi", "Mohit")
    val filtered = members
        .filter { it.startsWith("A") || it.startsWith("V") }
        .map { it.uppercase() }
        .sorted()
    println(filtered) // [ADITI, ANUBHAV, VIRAJ]
}`,
    codeExplanation: 'Kotlin collections separate read-only views from mutable modifications at the type level, preventing unexpected side effects.',
    exercise: {
      prompt: 'Given a list of test scores, filter out scores below 60, find the average, and partition into passing and distinction buckets.',
      starterSnippet: `fun analyzeScores(scores: List<Int>) {\n    // TODO: use collection transformations\n}`,
    },
  },
  {
    id: 'functional-programming',
    order: 7,
    title: 'Functional Programming & Lambdas',
    category: 'Advanced Patterns',
    difficulty: 'Intermediate',
    estimatedHours: '4-5 hrs',
    description: 'Higher-order functions, lambdas with receivers, inline functions, extension functions, and scope functions (let, apply, run, also, with).',
    keyConcepts: ['Higher-order functions', 'Trailing lambda convention', 'Extension functions on existing types', 'Scope functions (let, apply, also, run)', 'inline and reified type parameters'],
    officialDocUrl: 'https://kotlinlang.org/docs/lambdas.html',
    sampleCode: `fun String.toSlug(): String = lowercase().replace(" ", "-")

fun main() {
    val config = StringBuilder().apply {
        append("KUG Pune")
        append(" | ")
        append("Kotlin")
    }.toString()
    println(config)
    println("State of Modern Kotlin".toSlug())
}`,
    codeExplanation: 'Extension functions allow extending existing libraries or classes without subclassing or wrapping.',
    exercise: {
      prompt: 'Write an extension function on List<Int>.median() that calculates the median value.',
      starterSnippet: `fun List<Int>.median(): Double {\n    TODO("Return median")\n}`,
    },
  },
  {
    id: 'null-safety',
    order: 8,
    title: 'Null Safety & Type System',
    category: 'Type System',
    difficulty: 'Beginner',
    estimatedHours: '3 hrs',
    description: 'Kotlin’s hallmark feature: eliminating NullPointerExceptions from code with explicit nullable types (T?), safe calls (?.), and Elvis operator (?:).',
    keyConcepts: ['Nullable vs Non-nullable types', 'Safe call operator (?.)', 'Elvis operator (?:)', 'Not-null assertion (!!) and why to avoid it', 'Smart casting with is and null checks'],
    officialDocUrl: 'https://kotlinlang.org/docs/null-safety.html',
    sampleCode: `fun getMemberInitials(name: String?): String {
    val validName = name ?: return "ANON"
    return validName.take(2).uppercase()
}

fun main() {
    val user: String? = null
    val length = user?.length ?: 0
    println(getMemberInitials("Pune"))
    println(length)
}`,
    codeExplanation: 'The compiler tracks nullability at compile-time. Dereferencing a nullable type without checking is rejected before bytecode generation.',
    exercise: {
      prompt: 'Given a nullable User object with an optional address, safely extract the postal code with fallback to "411001" (Pune central).',
      starterSnippet: `data class User(val address: Address?)\ndata class Address(val postalCode: String?)\n\nfun getPostalCode(u: User?): String {\n    TODO("Return safe postal code")\n}`,
    },
  },
  {
    id: 'coroutines',
    order: 9,
    title: 'Coroutines & Structured Concurrency',
    category: 'Concurrency',
    difficulty: 'Advanced',
    estimatedHours: '6-8 hrs',
    description: 'Lightweight non-blocking concurrency: suspend functions, CoroutineScope, Dispatchers, structured parent-child lifecycle, and cancellation.',
    keyConcepts: ['suspend functions & continuation passing', 'Coroutine builders (launch, async)', 'Dispatchers.IO, Main, and Default', 'Structured concurrency & Job hierarchy', 'Cooperative cancellation with isActive'],
    officialDocUrl: 'https://kotlinlang.org/docs/coroutines-overview.html',
    videoUrl: 'https://www.youtube.com/watch?v=_hfBv0a09Jc',
    sampleCode: `// Requires kotlinx-coroutines-core
import kotlinx.coroutines.*

suspend fun fetchEventDetails(): String {
    delay(1000) // Non-blocking sleep
    return "PromptWars x KUG Pune"
}

fun main() = runBlocking {
    val deferred = async(Dispatchers.IO) { fetchEventDetails() }
    println("Fetching in background...")
    println("Loaded: \${deferred.await()}")
}`,
    codeExplanation: 'Coroutines suspend execution without blocking the underlying OS thread, allowing thousands of concurrent tasks with minimal memory overhead.',
    exercise: {
      prompt: 'Implement a function that fetches two mock API endpoints in parallel using async and combines their results.',
      starterSnippet: `import kotlinx.coroutines.coroutineScope\n\nsuspend fun combineData(): Pair<String, String> = coroutineScope {\n    TODO("Run parallel async operations")\n}`,
    },
  },
  {
    id: 'concurrency-flow',
    order: 10,
    title: 'Asynchronous Flow & Channels',
    category: 'Concurrency',
    difficulty: 'Advanced',
    estimatedHours: '5 hrs',
    description: 'Cold streams with Flow, backpressure, transformations, StateFlow and SharedFlow for reactive state management in modern architectures.',
    keyConcepts: ['Cold Flow vs Hot Channels', 'flow builder and collect terminal operator', 'StateFlow for UI state exposure', 'SharedFlow for one-off events', 'Flow operators (debounce, flatMapLatest)'],
    officialDocUrl: 'https://kotlinlang.org/docs/flow.html',
    sampleCode: `// Requires kotlinx-coroutines-core
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.runBlocking

fun countdownTimer(seconds: Int): Flow<Int> = flow {
    for (i in seconds downTo 1) {
        emit(i)
    }
}

fun main() = runBlocking {
    countdownTimer(5).collect { println("Remaining: $it") }
}`,
    codeExplanation: 'Kotlin Flow provides declarative asynchronous data streams with built-in cancellation and backpressure support.',
    exercise: {
      prompt: 'Create a flow that emits sensor readings and uses debounce to filter rapid fluctuations.',
      starterSnippet: `import kotlinx.coroutines.flow.Flow\nimport kotlinx.coroutines.flow.flow\n\nfun sensorFlow(): Flow<Double> = flow {\n    // TODO: emit readings\n}`,
    },
  },
  {
    id: 'android-development',
    order: 11,
    title: 'Modern Android with Jetpack Compose',
    category: 'Mobile Engineering',
    difficulty: 'Intermediate',
    estimatedHours: '8-10 hrs',
    description: 'Build Android apps using declarative Jetpack Compose UI, unidirectional data flow (UDF), ViewModel, and Lifecycle-aware coroutine scopes.',
    keyConcepts: ['Declarative Compose UI (@Composable)', 'State hoisting & remember', 'ViewModel with viewModelScope', 'Navigation in Compose', 'Material 3 design system in Kotlin'],
    officialDocUrl: 'https://developer.android.com/courses/pathways/compose',
    videoUrl: 'https://www.youtube.com/watch?v=k6aVv_oT9f8',
    sampleCode: `// Requires an Android project with Jetpack Compose Material 3
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun EventCard(title: String, location: String, onRegister: () -> Unit) {
    Card(modifier = Modifier.fillMaxWidth().padding(16.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(text = title, style = MaterialTheme.typography.titleMedium)
            Text(text = location, style = MaterialTheme.typography.bodySmall)
            Spacer(modifier = Modifier.height(12.dp))
            Button(onClick = onRegister) {
                Text("Register Now")
            }
        }
    }
}`,
    codeExplanation: 'Jetpack Compose replaces imperative Android XML with reactive Kotlin functions that automatically re-render when state changes.',
    exercise: {
      prompt: 'Build a composable CounterButton that tracks click count using remember { mutableIntStateOf(0) }.',
      starterSnippet: `import androidx.compose.runtime.Composable\n\n@Composable\nfun CounterButton() {\n    // TODO: implement state and button\n}`,
    },
  },
  {
    id: 'kmp',
    order: 12,
    title: 'Kotlin Multiplatform (KMP)',
    category: 'Cross-Platform',
    difficulty: 'Advanced',
    estimatedHours: '8 hrs',
    description: 'Share business logic, networking, and data layers across Android, iOS, Desktop, and Web without compromising native capabilities.',
    keyConcepts: ['commonMain vs platform targets', 'expect / actual declarations', 'Sharing Ktor Client & SQLDelight', 'Compose Multiplatform for shared UI', 'CocoaPods and Swift Package Manager integration'],
    officialDocUrl: 'https://www.jetbrains.com/help/kotlin-multiplatform-dev/get-started.html',
    videoUrl: 'https://www.youtube.com/watch?v=78HhBwJ0Wcg',
    sampleCode: `// commonMain/kotlin/Event.kt
data class Event(val title: String, val city: String)

fun Event.label(): String = "$title · $city"

// This code can be called from Android or iOS source sets.
fun meetupLabel(): String = Event("Kotlin Meetup", "Pune").label()`,
    codeExplanation: 'Place this file in commonMain. Each platform can call the shared functions. For platform-specific APIs, use expect/actual declarations in separate source sets.',
    exercise: {
      prompt: 'In a multiplatform project, declare PlatformLogger in commonMain and provide matching actual implementations in androidMain and iosMain.',
      starterSnippet: `// commonMain (requires matching platform actual declarations)\nexpect class PlatformLogger() {\n    fun log(msg: String)\n}`,
    },
  },
  {
    id: 'advanced-kotlin',
    order: 13,
    title: 'Advanced Kotlin & Compiler Plugins',
    category: 'Advanced Patterns',
    difficulty: 'Advanced',
    estimatedHours: '6 hrs',
    description: 'Type-safe builders (DSLs), contracts, inline value classes, reflection, K2 compiler architecture, and Kotlin Symbol Processing (KSP).',
    keyConcepts: ['Type-safe builders & @DslMarker', 'Inline value classes (@JvmInline)', 'Smart cast contracts', 'KSP (Kotlin Symbol Processing)', 'K2 Frontend Compiler internals'],
    officialDocUrl: 'https://kotlinlang.org/docs/type-safe-builders.html',
    sampleCode: `@JvmInline
value class MemberId(val value: String)

class HTMLBuilder {
    private val parts = mutableListOf<String>()

    fun text(value: String) {
        parts.add(value)
    }

    fun render(): String = parts.joinToString("")
}

fun html(block: HTMLBuilder.() -> Unit): String =
    HTMLBuilder().apply(block).render()

fun main() {
    println(html { text("Hello, Pune!") })
}`,
    codeExplanation: 'Value classes prevent primitive obsession by creating compile-time type safety with zero object allocation overhead at runtime.',
    exercise: {
      prompt: 'Write a small DSL builder for constructing JSON-like key-value payloads.',
      starterSnippet: `class JsonObjectBuilder {\n    // TODO: create DSL methods\n}`,
    },
  },
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'beginner-path',
    title: 'Kotlin Fundamentals Path',
    targetAudience: 'Students and developers new to Kotlin or coming from C++/Java/Python',
    duration: '2-3 Weeks',
    difficulty: 'Beginner',
    description: 'Build an rock-solid foundation in Kotlin syntax, type safety, control flow, functions, and object-oriented principles.',
    topicIds: ['fundamentals', 'variables-and-types', 'control-flow', 'functions', 'null-safety', 'oop'],
  },
  {
    id: 'intermediate-path',
    title: 'Idiomatic Kotlin & Collections',
    targetAudience: 'Engineers wanting to write expressive, functional, and modern Kotlin',
    duration: '2-3 Weeks',
    difficulty: 'Intermediate',
    description: 'Master functional programming idioms, collection pipelines, scope functions, extension functions, and sealed state hierarchies.',
    topicIds: ['oop', 'collections', 'functional-programming', 'null-safety'],
  },
  {
    id: 'android-path',
    title: 'Modern Android Developer Track',
    targetAudience: 'Mobile engineers building high-performance modern Android applications',
    duration: '4-5 Weeks',
    difficulty: 'Intermediate',
    description: 'From coroutines and reactive flows to full-fledged Jetpack Compose UI architecture and clean mobile design patterns.',
    topicIds: ['functions', 'null-safety', 'coroutines', 'concurrency-flow', 'android-development'],
  },
  {
    id: 'kmp-path',
    title: 'Kotlin Multiplatform (KMP) Track',
    targetAudience: 'Cross-platform engineers sharing architecture across Android and iOS',
    duration: '3-4 Weeks',
    difficulty: 'Advanced',
    description: 'Architecting shared data layers, expect/actual multi-target APIs, Ktor client integration, and multiplatform delivery.',
    topicIds: ['oop', 'coroutines', 'concurrency-flow', 'kmp', 'advanced-kotlin'],
  },
  {
    id: 'advanced-path',
    title: 'Advanced Systems & Compiler Architecture',
    targetAudience: 'Senior engineers, library authors, and performance specialists',
    duration: '3-4 Weeks',
    difficulty: 'Advanced',
    description: 'Deep dive into DSL builders, K2 compiler plugins, KSP code generation, inline value classes, and low-overhead patterns.',
    topicIds: ['functional-programming', 'coroutines', 'concurrency-flow', 'advanced-kotlin'],
  },
];

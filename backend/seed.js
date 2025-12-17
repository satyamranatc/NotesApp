import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Subject from './models/Subject.js';
import connectDB from './config/dbConfig.js';

dotenv.config();

const subjects = [
  {
    title: 'Java Data Structures & Algorithms',
    slug: 'java',
    description: 'Master Java for SDE roles. Covers OOPs, Collections, Multithreading, and System Design concepts.',
    icon: 'Coffee', // Lucide icon name
    gradient: 'from-orange-600 to-red-600',
    topics: [
      {
        title: 'JVM Architecture & Memory Management',
        content: 'Understand the Java Virtual Machine structure including Class Loader, Runtime Data Areas (Heap, Stack, Method Area), and Execution Engine. SDEs must know how Garbage Collection (GC) works to optimize applications.',
        code: `// Understanding Memory & GC
public class MemoryDemo {
    public static void main(String[] args) {
        // Objects are allocated in Heap
        String str = new String("Hello JVM"); 
        
        // Primitive types and references are in Stack
        int x = 10; 
        
        System.gc(); // Requesting Garbage Collection (not guaranteed)
        Runtime rt = Runtime.getRuntime();
        System.out.println("Total Memory: " + rt.totalMemory());
        System.out.println("Free Memory: " + rt.freeMemory());
    }
}`,
        language: 'java'
      },
      {
        title: 'OOPs: Polymorphism & Abstraction',
        content: 'Polymorphism allows objects to be treated as instances of their parent class (Runtime vs Compile-time). Abstraction hides complex implementation details and shows only the essential features of the object.',
        code: `// Abstract Class
abstract class Shape {
    abstract void draw();
}

class Circle extends Shape {
    void draw() {
        System.out.println("Drawing Circle");
    }
}

class Rectangle extends Shape {
    void draw() {
        System.out.println("Drawing Rectangle");
    }
}

public class OOPDemo {
    public static void main(String[] args) {
        Shape s = new Circle(); // Polymorphism
        s.draw(); 
    }
}`,
        language: 'java'
      },
      {
        title: 'Java Collections Framework',
        content: 'The Collections Framework provides valid data structures for storing and manipulating groups of objects. Key interfaces: List, Set, Map. Key Implementations: ArrayList, HashSet, HashMap, PriorityQueue.',
        code: `import java.util.*;

public class CollectionsDemo {
    public static void main(String[] args) {
        // HashMap for Key-Value pairs
        Map<String, Integer> scores = new HashMap<>();
        scores.put("Alice", 95);
        scores.put("Bob", 80);
        
        // Iterating over Map
        for(Map.Entry<String, Integer> entry : scores.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }
        
        // PriorityQueue (Min-Heap by default)
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        pq.add(10);
        pq.add(5);
        pq.add(20);
        
        System.out.println("Min Element: " + pq.poll()); // 5
    }
}`,
        language: 'java'
      },
      {
        title: 'Multithreading & Concurrency',
        content: 'Multithreading allows concurrent execution of two or more parts of a program for maximum utilization of CPU. SDEs encounter this in high-performance backend systems.',
        code: `class MyThread extends Thread {
    public void run() {
        System.out.println("Thread running: " + Thread.currentThread().getId());
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            MyThread t = new MyThread();
            t.start();
        }
    }
}`,
        language: 'java'
      }
    ]
  },
  {
    title: 'Python for SDE',
    slug: 'python',
    description: 'Python is a go-to for scripting, automation, and AI. Master decorators, generators, and data structures.',
    icon: 'Terminal',
    gradient: 'from-blue-500 to-yellow-500',
    topics: [
      {
        title: 'Advanced Data Structures',
        content: 'Beyond basic lists, Python offers powerful structures like Sets for unique elements and Dictionaries/HashMaps for O(1) lookups.',
        code: `# Set operations
set_a = {1, 2, 3, 4}
set_b = {3, 4, 5, 6}

print(f"Union: {set_a | set_b}")
print(f"Intersection: {set_a & set_b}")
print(f"Difference: {set_a - set_b}")

# Dictionary Comprehension
squares_map = {x: x**2 for x in range(5)}
print(squares_map)`,
        language: 'python'
      },
      {
        title: 'Decorators',
        content: 'Decorators are a powerful way to modify the behavior of a function or class. They are often used in web frameworks (like Flask/Django) for routing and authentication.',
        code: `def logger(func):
    def wrapper():
        print("Before function call")
        func()
        print("After function call")
    return wrapper

@logger
def say_hello():
    print("Hello SDE!")

say_hello()`,
        language: 'python'
      },
      {
        title: 'Generators & Yield',
        content: 'Generators allow you to declare a function that behaves like an iterator. They allow you to make a lazy iterator that does not store contents in memory.',
        code: `def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

# Using the generator
for num in fibonacci(5):
    print(num)`,
        language: 'python'
      },
      {
        title: 'Lambda & Higher-Order Functions',
        content: 'Lambda functions are anonymous small functions. Map, Filter, and Reduce are functional programming concepts often used in data processing pipelines.',
        code: `from functools import reduce

nums = [1, 2, 3, 4, 5]

# Filter even numbers
evens = list(filter(lambda x: x % 2 == 0, nums))

# Map to squares
squares = list(map(lambda x: x**2, evens))

# Reduce sum
total = reduce(lambda x, y: x + y, squares)

print(f"Result: {total}")`,
        language: 'python'
      }
    ]
  }
];

const seedDB = async () => {
  try {
    await connectDB();
    await Subject.deleteMany({}); // Clear existing data
    await Subject.insertMany(subjects);
    console.log('✅ Database seeded successfully with Java & Python SDE Content!');
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();

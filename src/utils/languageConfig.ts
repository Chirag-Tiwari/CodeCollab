export type Language = {
  id: string;
  label: string;
  wandboxCompiler: string;
  monacoLanguage: string;
  defaultCode: string;
  extension: string;
};

export type LanguageOption = {
  value: string;
  label: string;
};

export const LANGUAGES: Language[] = [
  {
    id: "python",
    label: "Python",
    wandboxCompiler: "cpython-3.10.15",
    monacoLanguage: "python",
    extension: ".py",
    defaultCode: `# Python\nprint("Hello, World!")`,
  },
  {
    id: "javascript",
    label: "JavaScript",
    wandboxCompiler: "nodejs-20.17.0",
    monacoLanguage: "javascript",
    extension: ".js",
    defaultCode: `// JavaScript\nconsole.log("Hello, World!");`,
  },
  {
    id: "typescript",
    label: "TypeScript",
    wandboxCompiler: "typescript-5.6.2",
    monacoLanguage: "typescript",
    extension: ".ts",
    defaultCode: `// TypeScript
const greet = (name: string): string => {
  return \`Hello, \${name}!\`;
};
console.log(greet("World"));`,
  },
  {
    id: "cpp",
    label: "C++",
    wandboxCompiler: "gcc-13.2.0",
    monacoLanguage: "cpp",
    extension: ".cpp",
    defaultCode: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
  },
  {
    id: "c",
    label: "C",
    wandboxCompiler: "gcc-13.2.0-c",
    monacoLanguage: "c",
    extension: ".c",
    defaultCode: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
  },
  {
    id: "java",
    label: "Java",
    wandboxCompiler: "openjdk-jdk-21+35",
    monacoLanguage: "java",
    extension: ".java",
    defaultCode: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
  },
  {
    id: "go",
    label: "Go",
    wandboxCompiler: "go-1.23.2",
    monacoLanguage: "go",
    extension: ".go",
    defaultCode: `package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`,
  },
  {
    id: "rust",
    label: "Rust",
    wandboxCompiler: "rust-1.82.0",
    monacoLanguage: "rust",
    extension: ".rs",
    defaultCode: `fn main() {
    println!("Hello, World!");
}`,
  },
];

export const getLanguageById = (id: string): Language =>
  LANGUAGES.find((l) => l.id === id) ?? LANGUAGES[0];

export const getLanguageOptions = (): LanguageOption[] =>
  LANGUAGES.map(({ id, label }) => ({ value: id, label }));

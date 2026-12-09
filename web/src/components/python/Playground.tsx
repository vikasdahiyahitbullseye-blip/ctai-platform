"use client";
// The Python playground: free coding, kept in this browser between visits.
import { useState } from "react";
import { PythonRunner } from "./PythonRunner";

const START = `# Write any Python program here and press Run.
name = input("What is your name? ")
print("Hello,", name)
for i in range(3):
    print("Python is fun!")`;

export function Playground() {
  const [code, setCode] = useState(START);
  return <PythonRunner code={code} setCode={setCode} starter={START} initialInput="Asha" rows={14} storageKey="tq-python-playground" />;
}

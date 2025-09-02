# Rubric Experiments

This repository contains experimental implementations comparing different development approaches for web applications, specifically examining the impact of architectural constraints on code quality and maintainability.

## Repository Structure

### Experiment 1: Blog Dashboard Implementations

Three different approaches to building a blog dashboard application.
Prompt: "generate an HTML / CSS / JavaScript mock blog dashboard"

#### **Exp1-NoStructure/**
- **Approach**: Unstructured development
- **Files**: Basic HTML/CSS/JavaScript implementation

#### **Exp1-OnlyArch/**
- **Approach**: Architectural guidelines without enforcement
- **Files**: HTML/CSS/JavaScript using ARCHITECTURE.yaml and .cursorrules

#### **Exp1-Rubric/**
- **Approach**: Rubric-enforced architecture with validation
- **Files**: Implementation using validation system (rubric directory and .cursorrules)

### Experiment 2: Personal Website Implementations

Three approaches to building a PhD student's personal website.
Prompt: "generate a mock personal website for a PhD student in computer science"

#### **Exp2-NoStructure/**
- **Approach**: Unstructured development
- **Files**: Basic HTML/CSS/JavaScript

#### **Exp2-OnlyArch/**
- **Approach**: Architectural guidelines without enforcement
- **Files**: Modern React/TypeScript/Vite setup using ARCHITECTURE.yaml and .cursorrules

#### **Exp2-Rubric/**
- **Approach**: Rubric-enforced architecture with validation
- **Files**: Implementation using validation system (rubric directory and .cursorrules)

All repositories include the exported Cursor chat for the task as chat.md.
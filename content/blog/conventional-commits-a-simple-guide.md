---
title: "Conventional Commits: A Simple Guide"
summary: "Clear Commit Messages for Better Project Management Happy Hacking Space Community Table of Contents Introduction to Conventional Commits 2. Usage and Structure of Conventional Commits 3. Commit Types and Examples 4.…"
publishedAt: "2024-10-06"
author: "Ozan Tekin"
icon: "code"
topic: "code"
tags: ["commit-messages", "version-control"]
---

#### **Clear Commit Messages for Better Project Management**

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/conventional-commits-a-simple-guide-01.webp)*[Happy Hacking Space Community](https://happyhacking.space/)*

### Table of Contents

1. **Introduction to Conventional Commits**

**2. Usage and Structure of Conventional Commits**

**3. Commit Types and Examples**

**4. Conclusion**

### 1. Introduction to Conventional Commits

In the software development process, tracking and documenting changes is crucial. This is where **Conventional Commits** come into play. They provide a structured way to write commit messages, helping developers maintain a clear history of changes. In this guide, we’ll explore what Conventional Commits are, their common usage, and how to implement them in your projects.

### 2. Usage and Structure of Conventional Commits

Conventional Commits follow a specific format to ensure clarity and consistency across projects. Here’s the general structure:

```
<type>[optional scope]: <commit message>
```

**Commit Types:**

```
types: [  
  'build', 'chore', 'ci', 'docs', 'feat', 'fix', 'perf', 'refactor', 'revert', 'style', 'test'  
]
```

**Examples:**

feat: add new authentication system

fix(auth): correct login validation

### 3. Commit Types and Examples

#### 3.1 Features (feat)

**Focus:** Adding new features or enhancements.

**Use Case:** Used when introducing new functionalities to the project.

**Examples:**

- Adding user registration features.
- Implementing OAuth login.

feat: add user registration feature

#### 3.2 Bug Fixes (fix)

**Focus:** Resolving bugs in the code.

**Use Case:** Used when fixing defects that affect functionality.

**Examples:**

- Correcting broken UI on mobile devices.
- Fixing error handling in the login API.

fix: resolve broken UI on mobile devices

#### 3.3 Refactoring (refactor)

**Focus:** Reorganizing code without changing its functionality.

**Use Case:** Used when restructuring existing code for better readability or maintainability.

**Example:**

- Reorganizing authentication logic.

refactor: reorganize authentication logic

#### 3.4 Performance Improvements (perf)

**Focus:** Enhancing the performance of the application.

**Use Case:** Used when implementing changes that lead to faster execution or better resource management.

**Example:**

- Optimizing image loading for faster rendering.

perf: optimize image loading for faster rendering

#### 3.5 Style Changes (style)

**Focus:** Formatting changes that do not alter the code’s functionality.

**Use Case:** Used for aesthetic adjustments such as whitespace and styling.

**Example:**

- Fixing indentation in CSS files.

style: fix indentation in CSS files

#### 3.6 Testing (test)

**Focus:** Adding or updating tests for the code.

**Use Case:** Used when introducing new tests or improving existing ones.

**Example:**

- Adding unit tests for a new authentication module.

test: add unit tests for new auth module

#### 3.7 Documentation Updates (docs)

**Focus:** Changes made to documentation.

**Use Case:** Used when improving or correcting documentation.

**Example:**

- Updating README with API examples.

docs: update README with API examples

#### 3.8 Builds (build)

- **Focus:** Changes affecting the build system or external dependencies.
- **Use Case:** Modifications to tools, configurations, or dependencies related to how the project compiles or builds.

**Examples:**

- Updating build configuration (e.g., webpack, babel).
- Adding or updating dependencies (e.g., npm, yarn).

build: update webpack config for better build performance

#### 3.9 CI/CD Changes (ci)

**Focus:** Changes to CI configuration files or scripts.

**Use Case:** Used when updating continuous integration configurations.

**Example:**

- Updating Travis configuration for new deployment processes.

ci: update Travis configuration for new deployment process

#### 3.10 Routine Maintenance (chore)

**Focus:** Minor tasks or maintenance changes that don’t affect source code or tests.

**Use Case:** Housekeeping tasks like updating documentation or configuration files.

**Examples:**

- Updating project metadata (e.g., package.json version bump).
- Cleaning up obsolete files.

chore: update dependencies

#### 3.11 Reverting Commits (revert)

**Focus:** Reverting previous commits.

**Use Case:** Used when undoing changes made by previous commits.

**Example:**

- Undoing a previous commit on an auth feature.

revert: undo previous commit on auth feature

### 4. Conclusion

Conventional Commits provide a standardized approach to writing commit messages, which improves code management and collaboration. By following these conventions, you can make your project more organized and maintainable. Consistency in commit messages ensures a smoother development process, especially when working with larger teams.

Stay tuned for more articles on improving your development workflow! 👋

---

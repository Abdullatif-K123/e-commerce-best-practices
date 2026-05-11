# BP Global State - React State Management Demo

A complete educational project demonstrating **different approaches to handling global state** in React using a simple **E-Commerce** application.

## 🎯 Purpose

This repository shows the evolution of state management techniques in React — from basic local state to modern solutions. Perfect for developers who want to understand **when and why** to use different state management strategies.

## ✨ Features

- Product listing with images
- Add to Cart functionality with quantity control
- Persistent cart count in Navbar
- Multiple branches showing different state management approaches
- Clean UI with Tailwind CSS
- Built with React 19 + TypeScript + Vite

## 📂 Branches Overview

| Branch                          | State Management Method       | Description |
|-------------------------------|-------------------------------|-----------|
| `master`                      | Local State (`useState`)      | Basic implementation. Each product manages its own quantity. |
| `uplifiting-state`            | Lifting State Up              | Cart state moved to parent (`App`) and passed via props. |
| `03-prop-drilling`            | Prop Drilling                 | Demonstrates the pain of deep prop passing. |
| `04-context-api-with-quantity`| React Context API             | Using Context to share cart state globally. |
| `fix-cart-quantity-bug`       | Context API (Fixed)           | Bug fixes for quantity handling. |

> **Recommended:** Checkout each branch and compare the code to understand the progression.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
git clone https://github.com/Abdullatif-K123/BP-global-state.git
cd BP-global-state

# Install dependencies
npm install

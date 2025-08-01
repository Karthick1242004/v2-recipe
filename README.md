# Recipe Creator App: Features & Functionality

Welcome to the hackathon! This document outlines the intended features of the **Recipe Creator** application. Your goal is to get the app working according to this specification.

---

## 1. Home Page

The Home Page is the central hub for browsing all recipes.

### Recipe Display
- All available recipes should be displayed as individual cards in a **grid layout**.

### Search
- A search bar allows users to **filter recipes** by typing in a search query.

### Advanced Filtering

#### Cascading Filters
- Users can filter by **Category** (e.g., `"Dinner"`, `"Dessert"`).
- When a category is selected, a **Cuisine** filter should become active, showing only cuisines relevant to that category.

#### Tag Filtering
- Users can select one or more **tags** (e.g., `"Vegan"`, `"Spicy"`) to refine the recipe list.
- The filtering should be **additive**, showing only recipes that match **all selected tags**.

### Navigation
- A **"Create New Recipe"** button navigates to the Recipe Builder.
- An **"Edit"** button on each recipe card navigates to the Recipe Builder with that recipe's data pre-filled.
- A **"Fork"** button on each recipe card navigates to the Recipe Builder with that recipe's data pre-filled, ready to be saved as a **new, separate recipe**.
- A **"My Pantry"** button navigates to the pantry management page.

---

## 2. Recipe Builder

The Recipe Builder is a **multi-step form** for creating, editing, and forking recipes.

### Create Mode
- Accessed from the **"Create New Recipe"** button.
- The form should be **empty**.
- Upon successful submission, the user should be navigated back to the **Home Page**, and the new recipe should appear in the list.

### Edit Mode
- Accessed from the **"Edit"** button on a recipe card.
- The form should load **pre-populated** with all data from that specific recipe.
- Saving should **update the original recipe**.

### Fork Mode
- Accessed from the **"Fork"** button.
- The form should load **pre-populated** with data.
- Saving should **create a brand new recipe**, not affect the original.

### Multi-Step Form

1. **Details**  
   Basic information like title, description, and calories.

2. **Ingredients**  
   A list of ingredients with their quantity and unit.  
   - Users can add or remove items from this list.  
   - The dropdown for ingredients should be populated from the user's **pantry**.

3. **Instructions**  
   An ordered list of cooking steps.

4. **Metadata**  
   A section to assign a category and add custom tags to the recipe.

### Save as Draft
- A **"Save Draft"** button should be available at all times.
- Saves the user's current progress in the form.

### Load Draft
- If a saved draft is detected when the user enters the builder, a **notification** should appear, giving the option to **load previous work**.

---

## 3. My Pantry Page

This page allows users to manage their personal inventory of ingredients.

### Add/Remove Ingredients
- Users can **add** new ingredients to their pantry list or **remove** existing ones.

### Ingredient Sharing
- The pantry list should be available across the **entire application**.
- When a user adds an ingredient here, it should become available as a **suggestion** in the Recipe Builder's **Ingredients** step.

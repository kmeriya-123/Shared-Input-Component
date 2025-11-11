# Task 2: Shared Input Component

## Description
A reusable, shared input component that handles multiple input types.

## Features
- Multiple input types support (text, email, password, textarea, checkbox, radio)
- Built-in validation and error handling
- Required field indicators
- Consistent styling
- Error message display
- Responsive design

## Component Props
- `type`: Input type (text, email, password, textarea, checkbox, radio)
- `label`: Label text
- `placeholder`: Placeholder or checkbox/radio label
- `value`: Current value
- `onChange`: Change handler function
- `error`: Error message string
- `required`: Boolean for required fields

## Installation

1. Extract the ZIP file
2. Open terminal in the project folder
3. Run: `npm install`
4. Run: `npm start`
5. Open browser at http://localhost:3000

## Usage Example
```jsx
<SharedInput
  type="text"
  label="Full Name"
  placeholder="Enter your name"
  value={formData.name}
  onChange={handleChange('name')}
  error={errors.name}
  required
/>
```

## Technologies Used
- React 18
- Tailwind CSS
- JavaScript ES6+

## Submitted for
BrainyBeam Info-Tech Pvt Ltd - Technology Assessment Task 2
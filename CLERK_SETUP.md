# Clerk Authentication Setup

This project has been configured with Clerk authentication. Here's what has been set up:

## Installation

The following Clerk package has been installed:
```bash
npm install @clerk/clerk-react
```

## Environment Variables

Create a `.env` file in the root directory with your Clerk API keys:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_Y2l2aWwtb2NlbG90LTU2LmNsZXJrLmFjY291bnRzLmRldiQ
CLERK_SECRET_KEY=your_secret_key_here
```

**Note:** Replace `your_secret_key_here` with your actual Clerk secret key from your Clerk dashboard.

## Components Created

### Authentication Components
- `src/components/SignIn.tsx` - Sign in page using Clerk's SignIn component
- `src/components/SignUp.tsx` - Sign up page using Clerk's SignUp component
- `src/components/UserProfile.tsx` - User profile management page
- `src/components/AuthGuard.tsx` - Route protection component
- `src/components/UserButton.tsx` - User dropdown menu with profile and sign out

### Protected Pages
- `src/pages/Dashboard.tsx` - Example dashboard that requires authentication

## Routes Added

The following authentication routes have been added to the app:

- `/sign-in` - Sign in page
- `/sign-up` - Sign up page
- `/profile` - User profile management (protected)
- `/dashboard` - Example dashboard (protected)

## Features Implemented

### 1. Global Authentication State
- The entire app is wrapped with `ClerkProvider` in `src/main.tsx`
- Authentication state is available throughout the app

### 2. Header Integration
- The header now shows different buttons based on authentication state:
  - **Not signed in**: Login and Sign Up buttons
  - **Signed in**: User avatar dropdown with profile and sign out options

### 3. Route Protection
- Use the `AuthGuard` component to protect routes that require authentication
- Example: `<AuthGuard><YourComponent /></AuthGuard>`

### 4. User Information
- Access user data using the `useUser()` hook
- User profile information is displayed in the dashboard

## Usage Examples

### Protecting a Route
```tsx
import AuthGuard from './components/AuthGuard';

<Route path="/protected" element={
  <AuthGuard>
    <YourProtectedComponent />
  </AuthGuard>
} />
```

### Accessing User Data
```tsx
import { useUser } from '@clerk/clerk-react';

const MyComponent = () => {
  const { user } = useUser();
  
  return (
    <div>
      <p>Welcome, {user?.firstName}!</p>
      <p>Email: {user?.primaryEmailAddress?.emailAddress}</p>
    </div>
  );
};
```

### Checking Authentication Status
```tsx
import { useAuth } from '@clerk/clerk-react';

const MyComponent = () => {
  const { isSignedIn, isLoaded } = useAuth();
  
  if (!isLoaded) {
    return <div>Loading...</div>;
  }
  
  return (
    <div>
      {isSignedIn ? 'You are signed in!' : 'Please sign in'}
    </div>
  );
};
```

## Next Steps

1. **Get your secret key**: Visit your Clerk dashboard and copy your secret key
2. **Update .env file**: Add your secret key to the `.env` file
3. **Test authentication**: Run the app and try signing up/signing in
4. **Customize components**: Modify the authentication components to match your design
5. **Add more protected routes**: Use `AuthGuard` to protect additional routes

## Running the App

```bash
npm run dev
```

Visit `http://localhost:5173` to see the authentication system in action.

## Clerk Dashboard

Make sure to configure your Clerk application in the Clerk dashboard:
1. Set up your authentication methods (email, social logins, etc.)
2. Configure your domains
3. Customize the appearance of your authentication components
4. Set up webhooks if needed

## Troubleshooting

- **Missing publishable key**: Make sure your `.env` file has the correct `VITE_CLERK_PUBLISHABLE_KEY`
- **Environment variables not loading**: Restart your development server after adding environment variables
- **Clerk components not loading**: Check that the `ClerkProvider` is properly wrapping your app 
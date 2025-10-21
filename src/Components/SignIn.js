
import React from 'react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';

function SignIn() {
  const signInWithGoogle = () => {
    signInWithPopup(auth, googleProvider);
  };

  return (
    <div className="sign-in">
      <h2>Welcome to the Chat!</h2>
      <p>Sign in to continue</p>
      <button onClick={signInWithGoogle}>
        <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google logo" style={{width: '24px', height: '24px'}} />
        Sign in with Google
      </button>
    </div>
  );
}

export default SignIn;


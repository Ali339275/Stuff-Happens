import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from "react-router";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

/*
✅ <BrowserRouter>
	•	✔️ Comes from React Router (react-router-dom).
	•	✔️ Enables routing/navigation in your React app.

✅ <StrictMode>
	•	✔️ Comes from React itself.
	•	✔️ A development-only tool
  •	Shows warnings in the console if:
      •	You use unsafe lifecycle methods.
      •	You have side effects that aren’t clean.

*/
import { ThemeProvider } from "@mui/material/styles";

import NavBar from "./components/NavBar";
import { UserProvider } from "./context/UserContext";
import { EmojiProvider } from "./context/EmojiContext";
import AppRoutes from "./Routes/AppRoutes";
import purpleTheme from "./themes/purpleTheme";

function App() {
  return (
    <ThemeProvider theme={purpleTheme}>
      <UserProvider>
        <EmojiProvider>
          <NavBar />
          <AppRoutes />
        </EmojiProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
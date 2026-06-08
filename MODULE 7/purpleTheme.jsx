import { createTheme} from "@mui/material/styles";

const purpleTheme = createTheme({
    palette: {
        primary: {
            main: "#800080"
        },
        secondary: {
            main: "#FF00FF"
        }
    },
    typography: {
        fontFamily: "Arial",
         h1:{
            fontSize: "2rem",
            fontWeight: "bold",
        },
    },
    components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: "20px",
                        textTransform: "none",
        },
    },
},

MuiTextField: {
    styleOverrides: {
        root: {
            marginTop: "10px",
        },
    },
   },
},

}); 

export default purpleTheme;
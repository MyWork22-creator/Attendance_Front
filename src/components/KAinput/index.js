

const KAinput = {
    base: {
        marginBottom: 3,
        marginTop: 2,
        color:"white",
        "& .MuiInputLabel-root": { color: "white" }, 
        "& .MuiOutlinedInput-root": {
          "& fieldset": { borderColor: "white" }, 
          "&:hover fieldset": { borderColor: "white" }, 
          "&.Mui-focused fieldset": { borderColor: "white" }, 
        input: { color: "white" },
      },
    },
    filter:{
        marginBottom: 3,
        width:"100%",
        height:"10px",
        "& .MuiInputLabel-root": { color: "gray" }, 
        "& .MuiOutlinedInput-root": {
          "& fieldset": { borderColor: "gray" }, 
          "&:hover fieldset": { borderColor: "gray" }, 
          "&.Mui-focused fieldset": { borderColor: "gray" },
        height: "50px",
        background:"#D9D9D9",
        input: { color: "black" },
        fontWeight:{fontWeight:"lighter"},
        },
    },
    select:{
     
      width:"100%",
      height:"100px",
      bgcolor:"#D9D9D9",
      justifyContent:"start",
      alignItems:"start",
     
    },
    file:{
      marginBottom: 3,
      width: 150,
      height: 150,
      border: "2px dashed #ccc",
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
      cursor: "pointer",
      bgcolor: "#f4f4f4",
      "&:hover": { borderColor: "#999" },
      "& .MuiInputLabel-root": { color: "gray" }, 
      "& .MuiOutlinedInput-root": {
        "& fieldset": { borderColor: "gray" }, 
        "&:hover fieldset": { borderColor: "gray" }, 
        "&.Mui-focused fieldset": { borderColor: "gray" },
      height: "50px",
      background:"#D9D9D9",
      input: { color: "black" },
      fontWeight:{fontWeight:"lighter"},
      },
  },
  toggleButtonStyle :{
    width: "160px",
  height: "54px",
  bgcolor: "#D9D9D9",
  color: "black",
  border: "1px solid gray",
  borderRadius: "5px",
  textTransform: "none",
  fontSize: "16px",
  "&.Mui-selected": {
    bgcolor: "#5D9C2C",
    color: "white",
    borderColor: "#5D9C2C",
  },
  "&:hover": {
    bgcolor: "#c4c4c4",
  },
  },
    error: {
      "& .MuiOutlinedInput-root": {
        "& fieldset": { borderColor: "red" }, // Red border for error
        "&:hover fieldset": { borderColor: "darkred" },
        "&.Mui-focused fieldset": { borderColor: "darkred" },
      },
      "& .MuiInputLabel-root": { color: "red" },
      color: "red",
    },
    success: {
      "& .MuiOutlinedInput-root": {
        "& fieldset": { borderColor: "green" },
        "&:hover fieldset": { borderColor: "darkgreen" },
        "&.Mui-focused fieldset": { borderColor: "darkgreen" },
      },
      "& .MuiInputLabel-root": { color: "green" },
      color: "green",
    },
    descrip:{
      marginBottom: 3,
      width:"100%",
      height:"100px",
      "& .MuiInputLabel-root": { color: "gray" }, 
      "& .MuiOutlinedInput-root": {
        alignItems:"start",
        "& fieldset": { borderColor: "gray" }, 
        "&:hover fieldset": { borderColor: "gray" }, 
        "&.Mui-focused fieldset": { borderColor: "gray" },
      height: "150px",
      background:"#D9D9D9",
      input: { color: "black" },
      fontWeight:{fontWeight:"lighter"},
      },
  },
  };
  
  export default KAinput;
  
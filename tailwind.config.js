/** @type {import("tailwindcss").Config} */
export default {
  content:["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme:{extend:{
    colors:{
      burgundy:{900:"#21070a",800:"#350b10",700:"#54121a",600:"#741c27"},
      vintage:{cream:"#f5ecdf",creamDark:"#d9c6ab",gold:"#d4af37",brown:"#1b100b",orange:"#e87948"}
    },
    fontFamily:{serif:["Cinzel","Georgia","serif"],sans:["Plus Jakarta Sans","sans-serif"]},
    boxShadow:{gold:"0 0 30px rgba(212,175,55,.18)"}
  }},
  plugins:[]
}
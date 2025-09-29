import { createContext, useEffect, useState } from "react";



export const context = createContext();
const userContextProvider = async ({ children }) => {
    const [users, setUsers] = useState([]);
    const usersUrl = "https://jsonplaceholder.typicode.com/users"
    await useEffect(() => {
        axios.get(usersUrl)
            .then((res) => {
                setUsers(res.data);
                console.log("res", res);
            })
            .catch(err => console.log(err));
    }, []);
    if (users.length === 0) return (
        <Typography variant="h1" component="div" gutterBottom sx={{ width: '100%', margin: '20px' }}>
            Not Yet
        </Typography>
    );
    

  return (
    <context.Provider value={{ users, setUsers }}>
      {children}
    </context.Provider>
  );
};
export default userContextProvider;
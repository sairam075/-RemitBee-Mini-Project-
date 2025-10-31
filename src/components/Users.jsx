"use client"
import { useEffect, useState, useContext } from "react";
import Card from "./Card";
import { SearchContext } from "./SearchProvider";

export default function Users() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { search } = useContext(SearchContext);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const fetchData = await fetch("https://jsonplaceholder.typicode.com/users");
        const jsonData = await fetchData.json();
        setData(jsonData);
        setLoading(false);
      } catch (error) {
        console.log("Error while fetching the data...", error);
      }
    };
    fetchUsers();
  }, []);

  const filterUsers = data.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <p className="text-center">Loading users...</p>;

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {filterUsers.map((user) => (
        <Card key={user.id} user={user} />
      ))}
    </div>
  );
}
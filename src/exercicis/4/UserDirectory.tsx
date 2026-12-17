import { useEffect, useMemo, useState, type JSX } from "react";
import type { User } from "./types";

const URL = "https://jsonplaceholder.typicode.com";

// TODO: /posts part

export default function UserDirectory() {
  const [users, setUsers] = useState<User[] | undefined>();
  const [isLoading, setIsLoading] = useState(true);

  const [filterName, setFilterName] = useState<string>("");
  const filteredUsers = useMemo(
    () =>
      users?.filter((user) =>
        user.name.toLowerCase().includes(filterName?.toLowerCase()),
      ),
    [filterName, users],
  );

  useEffect(() => {
    fetch(`${URL}/users`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP Error! Status ${response.status}`);
        }
        return response.json();
      })
      .then((data: User[]) => {
        console.log(data);
        setUsers(data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  function renderUserTable() {
    const userElements: JSX.Element[] = [];

    filteredUsers?.map((user) =>
      userElements.push(
        <tr key={user.id}>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>{user.address.city}</td>
        </tr>,
      ),
    );
    return userElements;
  }

  return (
    <>
      <input
        type="text"
        placeholder="Filter by name..."
        onChange={(e) => {
          setFilterName(e.target.value);
        }}
      />

      <table>
        <thead>
          <th>
            <th>Name</th>
          </th>
          <th>
            <th>Email</th>
          </th>
          <th>
            <th>City</th>
          </th>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td rowSpan={3}>Loading...</td>
            </tr>
          ) : (
            renderUserTable()
          )}
        </tbody>
      </table>
    </>
  );
}

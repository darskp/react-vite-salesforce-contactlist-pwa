import React, { useEffect, useState } from "react";
import { fetchContacts } from "../utils/salesforceApi";
import "../styles/ContactList.css";

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getContacts = async () => {
      try {
        const data = await fetchContacts();
        setContacts(data);
      } catch (err) {
        console.error("Error fetching contacts:", err);
      } finally {
        setLoading(false);
      }
    };
    getContacts();
  }, []);

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="contact-container">
      <h1 style={{marginTop:"20px"}}>Salesforce Contacts</h1>
      <div className="contact-grid">
        {contacts?.map((c) => (
          <div key={c.Id} className="contact-card">
            <h2>{c.Name}</h2>
            <p>{c.Email || "No email provided"}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactList;

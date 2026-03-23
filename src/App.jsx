import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    author: "",
    title: "",
    body: "",
    public: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();
      console.log("Post creato con successo:", data);

    } catch (error) {
      console.error("Errore durante l'invio del post:", error);
    }
  };

  return (
    <div className="container">
      <div>
        <h1>Crea un nuovo post</h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="author" className="margin">Autore</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Inserisci l'autore"
              required
            />
          </div>

          <div>
            <label htmlFor="title" className="margin">Titolo</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Inserisci il titolo"
              required
            />
          </div>

          <div>
            <label htmlFor="body" className="margin">Testo</label>
            <textarea
              id="body"
              name="body"
              value={formData.body}
              onChange={handleChange}
              placeholder="Scrivi il contenuto del post"
              rows="6"
              required
            ></textarea>
          </div>

          <div>
            <input
              type="checkbox"
              id="public"
              name="public"
              checked={formData.public}
              onChange={handleChange}
            />
            <label htmlFor="public" className="red">Rendi il post pubblico</label>
          </div>

          <button>Invia post</button>
        </form>
      </div>
    </div>
  );
}

export default App;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import NoteItems from "./NoteItems";
import { FiFilePlus } from "react-icons/fi";
import { Blocks } from "react-loader-spinner";
import Errors from "../Errors";

const AllNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const response = await api.get("/notes");

      const parsedNotes = response.data.map((note) => ({
        ...note,
        parsedContent: JSON.parse(note.content).content,
      }));
      setNotes(parsedNotes);
    } catch (error) {
      setError(error.response?.data?.message || "Something went wrong");
      console.error("Error fetching notes", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  if (error) {
    return <Errors message={error} />;
  }

  return (
    <div className="min-h-[calc(100vh-74px)] py-12 px-4 sm:px-6 lg:px-8 
      bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]">
      <div className="max-w-7xl mx-auto">
        {!loading && notes?.length > 0 && (
          <h1 className="font-montserrat text-white sm:text-4xl text-3xl font-bold mb-6">
            My Notes
          </h1>
        )}

        {loading ? (
          <div className="flex flex-col justify-center items-center h-72 text-white/80">
            <Blocks
              height="70"
              width="70"
              color="#4fa94d"
              ariaLabel="blocks-loading"
              wrapperClass="blocks-wrapper"
              visible={true}
            />
            <span className="mt-4 text-lg font-medium">Please wait...</span>
          </div>
        ) : (
          <>
            {notes?.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[50vh] p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-md">
                <h2 className="text-2xl font-semibold text-white mb-3 text-center">
                  You didn't create any note yet
                </h2>
                <p className="text-white/70 mb-6 text-center">
                  Start by creating a new note to keep track of your thoughts.
                </p>
                <Link to="/create-note">
                  <button className="flex items-center gap-2 px-5 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-medium transition">
                    <FiFilePlus size={24} />
                    Create New Note
                  </button>
                </Link>
              </div>
            ) : (
              <div className="pt-10 grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                {notes.map((item) => (
                  <NoteItems
                    key={item.id}
                    {...item}
                    id={item.id}
                    className="transition-transform hover:scale-105"
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AllNotes;

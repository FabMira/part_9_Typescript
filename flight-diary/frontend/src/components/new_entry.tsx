const NewEntry = ({
  handleSubmit,
  errorMessage,
}: {
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  errorMessage: string | "";
}) => {
  return (
    <div>
      <h2>Add new entry</h2>
      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          date
          <input type="text" name="date" />
        </div>
        <div>
          visibility
          <input type="text" name="visibility" />
        </div>
        <div>
          weather
          <input type="text" name="weather" />
        </div>
        <div>
          comment
          <textarea rows={1} name="comment" />
        </div>
        <button type="submit">Add Entry</button>
      </form>
    </div>
  );
};

export default NewEntry;

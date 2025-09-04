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
          <fieldset>
            <legend>Date</legend>
            <input type="date" name="date" />
          </fieldset>
        </div>
        <div>
          <fieldset>
            <legend>Visibility</legend>
            <input type="radio" name="visibility" value="great" />
            <label>great</label>
            <input type="radio" name="visibility" value="good" />
            <label>good</label>
            <input type="radio" name="visibility" value="ok" />
            <label>ok</label>
            <input type="radio" name="visibility" value="poor" />
            <label>poor</label>
          </fieldset>
        </div>
        <div>
          <fieldset>
            <legend>Weather</legend>
            <input type="radio" name="weather" value="sunny" />
            <label>sunny</label>
            <input type="radio" name="weather" value="cloudy" />
            <label>cloudy</label>
            <input type="radio" name="weather" value="rainy" />
            <label>rainy</label>
            <input type="radio" name="weather" value="stormy" />
            <label>stormy</label>
            <input type="radio" name="weather" value="snowy" />
            <label>snowy</label>
          </fieldset>
        </div>
        <div>
          <fieldset>
            <legend>Comment</legend>
            <textarea rows={1} name="comment" />
          </fieldset>
        </div>
        <button type="submit">Add Entry</button>
      </form>
    </div>
  );
};

export default NewEntry;

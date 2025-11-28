import {type FormEvent, useState} from "react";

interface Props {
  onSubmitForm: (taskInfo: string) => void;
}

const AddTaskFrom: React.FC<Props> = ({onSubmitForm}) => {
  const [taskName, setTaskName] = useState<string>("");

  const addTaskOnSubmitForm = (e: FormEvent) => {
    e.preventDefault();
    onSubmitForm(taskName);
    setTaskName("");
  }

  return (
    <form
      action="#"
      onSubmit={addTaskOnSubmitForm}
    >
      <div className="form-inner">
        <input
          value={taskName}
          type="text"
          className="field"
          onChange={(e) => setTaskName(e.target.value)}
        />
        <button
          className="form-btn"
          type="submit"
        >Add Task
        </button>
      </div>
    </form>
  );
};

export default AddTaskFrom;
import type {FormEventHandler} from "react";

interface Props {
  onSubmitForm: FormEventHandler;
}

const AddTaskFrom: React.FC<Props> = ({onSubmitForm}) => {
  return (
    <form action="#" onSubmit={onSubmitForm}>
      <div className="form-inner">
        <input
          type="text"
          className="field"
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
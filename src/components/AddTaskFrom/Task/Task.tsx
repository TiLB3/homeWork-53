import type {MouseEventHandler} from "react";

interface Props extends React.PropsWithChildren {
  taskDescription: string;
  onRemoveTask: MouseEventHandler;
}

const Task: React.FC<Props> = ({taskDescription, onRemoveTask}) => {
  return (
    <div className="task">
      <span>{taskDescription}</span>
      <button
        type="button"
        className="task-btn"
        onClick={onRemoveTask}
      >Delete task
      </button>
    </div>
  );
};

export default Task;
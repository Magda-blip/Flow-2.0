import { useState } from 'react';


export default function Dropdown(props) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <p>{props.label}</p>


      <button onClick={() => setIsVisible(!isVisible)}>
      </button>

      {isVisible && (
        <div>
          {props.options.map((option) => (
            <p key={option} onClick={() => props.onSelect(option)}>
              {option}
            </p>
          ))}

        </div>

      )}

    </div>

  );
} 
import Dropdown from './Dropdown.jsx';
import { useState } from 'react';

export default function ControlPanel() {

  const [selectedBatch, setSelectedBatch] = useState("");
  const [selectedStation, setSelectedStation] = useState("");
  const [selectedUser, setSelectedUser] = useState("");


  return (
    <>
      <Dropdown
        label="Välj batch"
        options={["Batch 101", "Batch 102", "Batch 103"]}
        onSelect={setSelectedBatch}
      />

      <Dropdown
        label="Välj arbetsmoment"
        options={["Stencilprinter", "Lödning", "Flashning"]}
        onSelect={setSelectedStation}
      />

      <Dropdown
        label="Användare"
        options={["Micke", "Malin", "Cissi", "Robban", "Daniel"]}
        onSelect={setSelectedUser}
      />
      <p>Vald batch: {selectedBatch}</p>
      <p>Valt arbetsmoment: {selectedStation}</p>
      <p>Vald användare: {selectedUser}</p>

    </>
  );
}




import React, { useState } from "react";
import {
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel
} from "@mui/material";

function GenderRadio() {

  const [gender, setGender] = useState("");

  return (
    <div>

      <FormControl>

        <FormLabel>Gender</FormLabel>

        <RadioGroup
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >

          <FormControlLabel
            value="Male"
            control={<Radio />}
            label="Male"
          />

          <FormControlLabel
            value="Female"
            control={<Radio />}
            label="Female"
          />

        </RadioGroup>

      </FormControl>

      <h2>Selected : {gender}</h2>

    </div>
  );
}

export default GenderRadio;
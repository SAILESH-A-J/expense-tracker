import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext.js";

function Navbar() {
  const { budget, setBudget } = useContext(ExpenseContext);

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand fw-bold fs-4">
        EXPENSE TRACKER
      </span>
      <div className="d-flex align-items-center gap-3">
        <label className="text-white mb-0">Budget (₹)</label>
        <input
          type="number"
          className="form-control-sm w-auto"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          placeholder="Set Budget"
        />
      </div>
    </nav>
  );
}

export default Navbar;
import { ExpenseProvider } from "./context/ExpenseContext.js";
import Navbar from "./components/Navbar.js";
import Summary from "./components/Summary.js";
import TransactionForm from "./components/TransactionForm.js";
import TransactionList from "./components/TransactionList.js";
import Charts from "./components/Charts.js";
import ExportButtons from "./components/ExportButtons.js";

function App() {
  return (
    <ExpenseProvider>
      <Navbar />
      <div className="container mt-4">
        <Summary />
        <TransactionForm />
        <Charts />
        <ExportButtons />
        <TransactionList />
      </div>
    </ExpenseProvider>
  );
}

export default App;

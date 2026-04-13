//card.js ko dashboard py import//
//dashboard.jss the manager
import Card from "../components/Card";

function Dashboard() { //main function
  return (
    <div className="dashboard">
      <Card title="Users" value="1200" />
      <Card title="Revenue" value="$5000" />
      <Card title="Orders" value="320" />
    </div>
  );
}

export default Dashboard;

<template>
  <div class="dashboard-container">
    <h2 class="dashboard-title">Dashboard</h2>
    <div class="cards">
      <div class="card employees">
        <div class="card-header">
          <span>Total Employees</span>
          <v-icon icon="mdi-account-group" size="40"></v-icon>
        </div>
        <p>95</p>
      </div>

      <div class="card active">
        <div class="card-header">
          <span>Active Employees</span>
          <v-icon icon="mdi-account-check" size="40"></v-icon>
        </div>
        <p>90</p>
      </div>

      <div class="card leave">
        <div class="card-header">
          <span>On Leave</span>
          <v-icon icon="mdi-account-clock" size="40"></v-icon>
        </div>
        <p>5</p>
      </div>

      <div class="card teams">
        <div class="card-header">
          <span>Teams</span>
          <v-icon icon="mdi-account-multiple" size="40"></v-icon>
        </div>
        <p>12</p>
      </div>

         <div class="card leave">
        <div class="card-header">
          <span>On Leave</span>
          <v-icon icon="mdi-account-clock" size="40"></v-icon>
        </div>
        <p>5</p>
      </div>

    </div>
  </div>
</template>

<style>
.dashboard-container {
  padding: 24px;
  background: #f5f7fb;
  min-height: 100vh;
}

.dashboard-title {
  font-size: 32px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 24px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.card {
  position: relative;
  overflow: hidden;
  padding: 24px;
  border-radius: 18px;
  color: white;
  min-height: 160px;
  cursor: pointer;
  transition: all 0.35s ease;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 18px 35px rgba(0, 0, 0, 0.18);
}

.card::before {
  content: "";
  position: absolute;
  width: 140px;
  height: 140px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  top: -40px;
  right: -40px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card span {
  font-size: 18px;
  font-weight: 600;
  opacity: 0.95;
}

.card p {
  font-size: 48px;
  font-weight: bold;
  margin-top: 30px;
  margin-bottom: 0;
}

/* Card Colors */

.employees {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.active {
  background: linear-gradient(135deg, #11998e, #38ef7d);
}

.leave {
  background: linear-gradient(135deg, #ff9966, #ff5e62);
}

.teams {
  background: linear-gradient(135deg, #36d1dc, #5b86e5);
}
</style>
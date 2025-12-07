<template>
  <div class="card simple-table">
    <h3>Data Table</h3>
    <p>Source API: {{ api }}</p>
    <table>
      <thead>
        <tr>
          <th>Category</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>A</td>
          <td>100</td>
        </tr>
        <tr>
          <td>B</td>
          <td>200</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
// defineProps is a macro

const props = defineProps<{
  api: string;
}>();
</script>

<style scoped>
.card {
  background: white;
  margin: 10px;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  border-bottom: 1px solid #eee;
  padding: 8px;
  text-align: left;
}
</style>

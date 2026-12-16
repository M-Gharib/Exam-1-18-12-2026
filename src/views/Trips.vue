<template>
  <h3>Trips</h3>

  <!-- TODO E1-Q04: see the exam question (one <Trip> for each record of the trips array) -->
</template>

<script>
// TODO E1-Q03: see the exam question

export default {
  name: "Trips",
  components: {
// TODO E1-Q03: see the exam question
  },
  data() {
    return {
      trips: [],
    };
  },
  methods: {
    fetchRecords() {
      fetch(`http://localhost:3000/api/trips`)
        .then((response) => response.json())
        .then((data) => (this.trips = data))
        .catch((err) => console.log(err.message));
    },
  },
  mounted() {
    this.fetchRecords();
    console.log("mounted");
  },
};
</script>

<style scoped>
h3 {
  text-align: center;
  color: rgb(8, 110, 110);
}
</style>

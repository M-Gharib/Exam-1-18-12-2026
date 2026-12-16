<template>
  <div class="a-trip">
    <!-- TODO E1-Q07: see the exam question (form that presents the trip) -->
    <!-- TODO E1-Q10: see the exam question (button "Update Trip") -->
    <!-- TODO E1-Q14: see the exam question (red cell and disabled button; changes the lines of E1-Q07 and E1-Q10) -->
  </div>
</template>

<script>
export default {
  name: "ATrip",
  // Given (shown in the stems of E1-Q07 and E1-Q13)
  data() {
    return {
      trip: {}, // filled by fetchTrip() on mount
      maxPerBus: 50,
    };
  },
  // TODO E1-Q13: see the exam question (computed property fitsInBuses)
  // Placeholder so that E1-Q14 can be tried out (E1-Q14 says that fitsInBuses already exists):
  // it always returns true and has to be replaced by the answer of E1-Q13.
  computed: {
    fitsInBuses() {
      return true;
    },
  },
  methods: {
    // TODO E1-Q06: see the exam question (fetchTrip(id): GET request for the trip with the given id)
    // TODO E1-Q11: see the exam question (updateTrip(id, participants, buses, description): PUT request)
  },
  mounted() {
    // TODO E1-Q06: see the exam question (call fetchTrip with the id of the route parameter)
    console.log("mounted");
  },
};
</script>

<style scoped>
h1 {
  font-size: 20px;
}
input {
  width: 100px;
  text-align: center;
}
h3 {
  text-align: center;
}

/* TODO E1-Q08: see the exam question (styling of the form) */

/* Given (see E1-Q14): red background of the cell with the class "invalid" */
.form input.invalid {
  background-color: red;
}

/* Cosmetic styling (given, not part of any question) */
.form {
  text-align: left;
}
.form h1 {
  color: white;
  text-align: center;
}
.form label {
  color: #f1f1f1;
  font-size: 14px;
  margin-bottom: 4px;
}
.form input {
  border: 0;
}
</style>

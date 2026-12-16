<template>
  <!-- TODO E1-Q01: see the exam question (template of the "Trip" component, one row per trip) -->
  <!-- TODO E1-Q05: see the exam question (the code of the trip has to become a link) -->
  <div></div>
</template>

<script>
export default {
  name: "Trip",
  // Given (not asked in the exam): the component receives one record of the trips table as a prop
  props: {
    trip: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
/* TODO E1-Q02: see the exam question (styling of the component) */

/* Cosmetic styling (given, not part of any question) */
.trip {
  text-align: left;
}
.cell a {
  color: #ffe8a3;
}
</style>

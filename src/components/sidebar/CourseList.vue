<template>
  <div class="list">
    <div
        v-for="course in activeCourses"
        class="item"
        :key="course.id"
        :style="styleItem(course)"
        @click="$emit('select-course', course)">
      <span v-if="course.role === 'instructor'" class="instr">i</span>
      <span v-else-if="course.role === 'ta'" class="ta">TA</span>
      {{ course.class_name}}
    </div>

    <div v-if="archivedCourses.length > 0" class="archive">
      <button type="button" class="archive-toggle" :aria-expanded="archiveOpen.toString()" @click="archiveOpen = !archiveOpen">
        Archive <span aria-hidden="true">{{ archiveOpen ? "-" : "+" }}</span>
      </button>
      <template v-if="archiveOpen">
        <div
            v-for="course in archivedCourses"
            class="item archived-item"
            :key="course.id"
            :style="styleItem(course)"
            @click="$emit('select-course', course)">
          <span v-if="course.role === 'instructor'" class="instr">i</span>
          <span v-else-if="course.role === 'ta'" class="ta">TA</span>
          {{ course.class_name}}
        </div>
      </template>
    </div>

    <p v-if="allCourses.length === 0" class="empty"> No classes yet </p>
  </div>
</template>

<script>
  const ROLE_RANK = {
    instructor: 0,
    ta: 1,
    student: 2,
  }

  export default {
    name: "course-list",
    props: {
      instructor: {
        type: Array,
        default: () => [],
      },
      ta: {
        type: Array,
        default: () => [],
      },
      student: {
        type: Array,
        default: () => [],
      },
      selectedCourse: Object,
    },
    data() {
      return {
        archiveOpen: false,
      }
    },
    computed: {
      archiveCutoff: function() {
        const cutoff = new Date()
        cutoff.setFullYear(cutoff.getFullYear() - 1)
        return cutoff
      },
      allCourses: function() {
        const byId = new Map()
        const addCourses = (courses, role) => {
          courses.forEach(course => {
            const existing = byId.get(course.id)
            if (!existing || ROLE_RANK[role] < ROLE_RANK[existing.role]) {
              byId.set(course.id, { ...course, role })
            }
          })
        }

        addCourses(this.instructor, "instructor")
        addCourses(this.ta, "ta")
        addCourses(this.student, "student")

        return Array.from(byId.values()).sort((a, b) => {
          const aCreatedAt = new Date(a.createdAt || 0).getTime()
          const bCreatedAt = new Date(b.createdAt || 0).getTime()
          return bCreatedAt - aCreatedAt
        })
      },
      activeCourses: function() {
        return this.allCourses.filter(course => !this.isArchived(course))
      },
      archivedCourses: function() {
        return this.allCourses.filter(course => this.isArchived(course))
      },
    },
    watch: {
      selectedCourse: {
        immediate: true,
        handler: function(course) {
          if (course && this.isArchived(course)) {
            this.archiveOpen = true
          }
        },
      },
    },
    methods: {
      styleItem: function(course) {
        if (this.selectedCourse && this.selectedCourse.id === course.id) {
          return 'background-color: #60348a; color: #fff;'
        }
      },
      isArchived: function(course) {
        const createdAt = new Date(course.createdAt || 0)
        return createdAt < this.archiveCutoff
      }
    },
  }
</script>

<style scoped>
  .list .item {
    margin-top: 10px;
    padding: 10px;
    cursor: pointer;
    border-bottom-left-radius: 5px;
    border-top-left-radius: 5px;
  }
  .list .item:hover {
    background-color: #ddd;
  }
  .archive {
    margin-top: 10px;
  }
  .list .archive-toggle {
    width: calc(100% - 20px);
    padding: 8px 10px;
    border: 0;
    border-bottom-left-radius: 5px;
    border-top-left-radius: 5px;
    background-color: #ddd;
    color: #333;
    text-align: left;
    cursor: pointer;
  }
  .list .archive-toggle:hover {
    background-color: #d0d0d0;
  }
  .archived-item {
    color: #555;
  }
  p.empty {
    padding: 10px;
    color: #888;
    font-family: monospace;
    font-style: italic;
  }
  .instr {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: #f4ad3e;
    color: #fff;
    font-size: 14px;
    font-family: 'Verdana', 'Geneva', sans-serif;
    width: 20px;
    height: 20px;
    border: 1px solid #eee;
    border-radius: 4px;
    }

  .ta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: #3e60f4;
    color: #fff;
    font-size: 10px;
    font-family: 'Verdana', 'Geneva', sans-serif;
    width: 20px;
    height: 20px;
    border: 1px solid #eee;
    border-radius: 4px;
    }
</style>

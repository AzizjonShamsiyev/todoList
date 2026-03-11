<template>
<div class="app-container">
  <header class="header">
    <h1>Task List Manager</h1>
  </header>
  <main class="main-content">
    <div class="input-area">
      <el-input 
        v-model="newTaskName"
        style="width: 300px;margin-right: 10px;" 
        placeholder="Enter new task name"
        clearable
        />
        <el-button type="primary" @click="addTask">Add Task</el-button>
    </div>
  </main>
</div>
</template>

<script setup>
import {ref} from 'vue'
import { ElMessage } from 'element-plus'

const newTaskName = ref('')

const tasks = ref([
  {id: 1, name: 'Install Node.js and Vue 3', isCompleted: true}
])

const addTask = () => {
  if (newTaskName.value.trim() === ''){
    ElMessage.warning('Please enter a task name')
    return
  }
  const newTask = {
    id: Date.now(),
    name: newTaskName.value.trim(),
    isCompleted: false
  }
  tasks.value.unshift(newTask)
  newTaskName.value = ''
  console.log(tasks.value)


}
</script>

<style scoped>
.app-container{
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #ebeef5;
  padding-bottom: 15px;
  margin-bottom: 20px;
}
</style>
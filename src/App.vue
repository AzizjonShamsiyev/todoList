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
    <el-table :data="tasks" border stripe style="width:100%;margin-top: 20px">
      <el-table-column prop="name" label="Task Name" min-width="200"/>
      <el-table-column label="Status" width="120">
        <template #default="scope">
          <el-tag :type="scope.row.isCompleted ? 'success':'warning'">
            {{ scope.row.isCompleted ? 'completed' : 'pending' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="Actions" width="200">
        <template #default="scope">
          <el-button 
            size="small" 
            :type="scope.row.isCompleted ? 'info':'success'" 
            @click="toggleTaskStatus(scope.row)"
          >
            {{ scope.row.isCompleted ? 'undo' : 'complete' }}
          </el-button>
          <el-button 
            size="small" 
            type="danger" 
            @click="deleteTask(scope.row.id)">
            delete
          </el-button>
        </template>

      </el-table-column>
    </el-table>
  </main>
</div>
</template>

<script setup>
import {ref} from 'vue'
import { ElMessage } from 'element-plus'
import { el } from 'element-plus/es/locale/index.mjs'

const newTaskName = ref('')

const tasks = ref([
  {id: 1, name: 'Install Node.js and Vue 3', isCompleted: true}
])


//the method of the task addition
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

//the method of the task status toggle
const toggleTaskStatus = (task) => {
  task.isCompleted = !task.isCompleted
}

// the method of the task deletion
const deleteTask = (taskId) => {
  tasks.value = tasks.value.filter(task => task.id !== taskId)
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
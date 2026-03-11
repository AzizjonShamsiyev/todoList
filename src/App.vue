<template>
<div class="app-container">
  <header class="header">
    <h1>{{ $t('app.title') }}</h1>
    <div class="lan_switcher">
      <el-button 
        size="small" 
        :type="locale === 'en' ? 'primary' : 'default'" 
        @click="switchLanguage('en')"
      >
        English
      </el-button>
      <el-button 
        size="small" 
        :type="locale === 'uz' ? 'primary' : 'default'" 
        @click="switchLanguage('uz')"
      >
        O'zbekcha
      </el-button>
    </div>
  </header>
  <main class="main-content">
    <div class="input-area">
      <el-input 
        v-model="newTaskName"
        style="width: 300px;margin-right: 10px;" 
        :placeholder="$t('task.placeholder')"
        clearable
        />
        <el-button type="primary" @click="addTask">{{ $t('task.add') }}</el-button>
    </div>
    <el-table :data="tasks" border stripe style="width:100%;margin-top: 20px">
      <el-table-column prop="name" :label="$t('task.name')" min-width="200"/>
      <el-table-column :label="$t('task.status')" width="120">
        <template #default="scope">
          <el-tag :type="scope.row.isCompleted ? 'success':'warning'">
            {{ scope.row.isCompleted ? $t('task.completed') : $t('task.pending') }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="$t('task.action')" width="200">
        <template #default="scope">
          <el-button 
            size="small" 
            :type="scope.row.isCompleted ? 'info':'success'" 
            @click="toggleTaskStatus(scope.row)"
          >
            {{ scope.row.isCompleted ? $t('task.undo') : $t('task.complete') }}
          </el-button>
          <el-button 
            size="small" 
            type="danger" 
            @click="deleteTask(scope.row.id)">
            {{ $t('task.delete') }}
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
import { useI18n } from 'vue-i18n'
import { setSavedLocale } from './i18n'

const newTaskName = ref('')

const { t, locale } = useI18n()

const tasks = ref([
  {id: 1, name: 'Install Node.js and Vue 3', isCompleted: true}
])

//the method of the task addition
const addTask = () => {
  if (newTaskName.value.trim() === ''){
    ElMessage.warning(t('message.emptyTaskName'))
    return
  }
  const newTask = {
    id: Date.now(),
    name: newTaskName.value.trim(),
    isCompleted: false
  }
  tasks.value.unshift(newTask)
  newTaskName.value = ''
}

//the method of the language switch
const switchLanguage = (lang) => {
  locale.value = lang
  setSavedLocale(lang)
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
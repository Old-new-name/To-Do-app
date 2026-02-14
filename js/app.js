const { createApp } = Vue;

createApp({
    data() {
        return {
            tasks: [],
            newTaskText: '',
            isMenuOpen: false,
            isDarkTheme: false
        }
    },
    
    methods: {
        addTask() {
            const text = this.newTaskText.trim();
            if (text) {
                this.tasks.push({
                    id: Date.now(),
                    text: text,
                    completed: false
                });
                this.newTaskText = '';
            }
        },
        
        deleteTask(taskId) {
            this.tasks = this.tasks.filter(task => task.id !== taskId);
        },
        
        toggleMenu() {
            this.isMenuOpen = !this.isMenuOpen;
        },
        
        closeMenu() {
            this.isMenuOpen = false;
        },

        toggleTheme() {
            const currentTheme = document.body.className;
            if (currentTheme === 'light-theme') {
            document.body.className = 'dark-theme';
            } else {
            document.body.className = 'light-theme';
            }
            console.log('Theme toggled:', this.isDarkTheme); // для проверки
            return 0;
        },
        
        navigateTo(page) {
            this.isMenuOpen = false;
            console.log('Navigate to:', page);
        },
        
        logout() {
            this.isMenuOpen = false;
            console.log('Logout');
        }
    }
}).mount('#app');
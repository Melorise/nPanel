import { Layout } from '@/routers/constant';

const hostRouter = {
    sort: 7,
    path: '/hosts',
    name: 'System-Menu',
    component: Layout,
    redirect: '/hosts/files',
    meta: {
        icon: 'p-host',
        title: 'menu.system',
    },
    children: [
        {
            path: '/hosts/files',
            name: 'File',
            props: true,
            component: () => import('@/views/host/file-management/index.vue'),
            meta: {
                icon: 'p-file-menu',
                title: 'menu.files',
                permission: 'host_file_view',
            },
        },
        {
            path: '/hosts/monitor/monitor',
            name: 'Monitorx',
            component: () => import('@/views/host/monitor/monitor/index.vue'),
            meta: {
                icon: 'p-system-monitor-menu',
                title: 'menu.monitor',
                permission: 'host_monitor_view',
            },
        },
        {
            path: '/hosts/monitor/setting',
            name: 'HostMonitorSetting',
            component: () => import('@/views/host/monitor/setting/index.vue'),
            hidden: true,
            meta: {
                activeMenu: '/hosts/monitor/monitor',
                title: 'menu.monitor',
                detail: 'commons.button.set',
                permission: 'host_monitor_view',
            },
        },
        {
            path: '/hosts/process/process',
            name: 'Process',
            component: () => import('@/views/host/process/process/index.vue'),
            meta: {
                icon: 'p-process-menu',
                title: 'menu.processManage',
                detail: 'menu.process',
                activeMenu: '/hosts/process/process',
                keepAlive: true,
                permission: 'host_process_view',
            },
        },
        {
            path: '/hosts/process/network',
            name: 'ProcessNetwork',
            hidden: true,
            component: () => import('@/views/host/process/network/index.vue'),
            meta: {
                parent: 'menu.processManage',
                title: 'menu.network',
                activeMenu: '/hosts/process/process',
                permission: 'host_process_view',
            },
        },
    ],
};

export default hostRouter;

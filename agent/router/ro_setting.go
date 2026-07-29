package router

import (
	v2 "github.com/1Panel-dev/1Panel/agent/app/api/v2"
	"github.com/gin-gonic/gin"
)

type SettingRouter struct{}

func (s *SettingRouter) InitRouter(Router *gin.RouterGroup) {
	settingRouter := Router.Group("settings")
	baseApi := v2.ApiGroupApp.BaseApi
	{
		settingRouter.POST("/search", baseApi.GetSettingInfo)
		settingRouter.POST("/terminal/ai/search", baseApi.GetTerminalAISettingInfo)
		settingRouter.POST("/files/ai/search", baseApi.GetFileManageAISettingInfo)
		settingRouter.POST("/file-history/search", baseApi.GetFileHistorySettingInfo)
		settingRouter.GET("/website/dir", baseApi.LoadWebsiteDir)
		settingRouter.GET("/search/available", baseApi.GetSystemAvailable)
		settingRouter.POST("/update", baseApi.UpdateSetting)
		settingRouter.POST("/terminal/ai/update", baseApi.UpdateTerminalAISetting)
		settingRouter.POST("/files/ai/update", baseApi.UpdateFileManageAISetting)
		settingRouter.POST("/file-history/update", baseApi.UpdateFileHistorySetting)

		settingRouter.POST("/description/save", baseApi.SaveDescription)

		settingRouter.GET("/basedir", baseApi.LoadBaseDir)

		settingRouter.POST("/ssh/check", baseApi.CheckLocalConn)
		settingRouter.GET("/ssh/conn", baseApi.LoadLocalConn)
		settingRouter.POST("/ssh/default", baseApi.SetDefaultIsConn)
		settingRouter.POST("/ssh", baseApi.SaveLocalConn)
		settingRouter.POST("/ssh/check/info", baseApi.CheckLocalConnByInfo)
	}
}

import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../wayfinder'
/**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::login
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:22
 * @route '/login'
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::login
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:22
 * @route '/login'
 */
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::login
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:22
 * @route '/login'
 */
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::login
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:22
 * @route '/login'
 */
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::login
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:22
 * @route '/login'
 */
    const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: login.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::login
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:22
 * @route '/login'
 */
        loginForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: login.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::login
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:22
 * @route '/login'
 */
        loginForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: login.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    login.form = loginForm
/**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::logout
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:56
 * @route '/logout'
 */
export const logout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

logout.definition = {
    methods: ["post"],
    url: '/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::logout
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:56
 * @route '/logout'
 */
logout.url = (options?: RouteQueryOptions) => {
    return logout.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::logout
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:56
 * @route '/logout'
 */
logout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::logout
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:56
 * @route '/logout'
 */
    const logoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: logout.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Auth\AuthenticatedSessionController::logout
 * @see app/Http/Controllers/Auth/AuthenticatedSessionController.php:56
 * @route '/logout'
 */
        logoutForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: logout.url(options),
            method: 'post',
        })
    
    logout.form = logoutForm
/**
* @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:23
 * @route '/'
 */
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:23
 * @route '/'
 */
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:23
 * @route '/'
 */
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:23
 * @route '/'
 */
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:23
 * @route '/'
 */
    const dashboardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: dashboard.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:23
 * @route '/'
 */
        dashboardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: dashboard.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:23
 * @route '/'
 */
        dashboardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: dashboard.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    dashboard.form = dashboardForm
/**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
export const gisMapView = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: gisMapView.url(options),
    method: 'get',
})

gisMapView.definition = {
    methods: ["get","head"],
    url: '/gis-map-view',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
gisMapView.url = (options?: RouteQueryOptions) => {
    return gisMapView.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
gisMapView.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: gisMapView.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
gisMapView.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: gisMapView.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
    const gisMapViewForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: gisMapView.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
        gisMapViewForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: gisMapView.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
        gisMapViewForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: gisMapView.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    gisMapView.form = gisMapViewForm
/**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
export const liveMonitoring = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: liveMonitoring.url(options),
    method: 'get',
})

liveMonitoring.definition = {
    methods: ["get","head"],
    url: '/live-monitoring',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
liveMonitoring.url = (options?: RouteQueryOptions) => {
    return liveMonitoring.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
liveMonitoring.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: liveMonitoring.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
liveMonitoring.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: liveMonitoring.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
    const liveMonitoringForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: liveMonitoring.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
        liveMonitoringForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: liveMonitoring.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
        liveMonitoringForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: liveMonitoring.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    liveMonitoring.form = liveMonitoringForm
/**
* @see \App\Http\Controllers\RecommendationController::__invoke
 * @see app/Http/Controllers/RecommendationController.php:13
 * @route '/recommendations'
 */
export const recommendations = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recommendations.url(options),
    method: 'get',
})

recommendations.definition = {
    methods: ["get","head"],
    url: '/recommendations',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RecommendationController::__invoke
 * @see app/Http/Controllers/RecommendationController.php:13
 * @route '/recommendations'
 */
recommendations.url = (options?: RouteQueryOptions) => {
    return recommendations.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RecommendationController::__invoke
 * @see app/Http/Controllers/RecommendationController.php:13
 * @route '/recommendations'
 */
recommendations.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recommendations.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\RecommendationController::__invoke
 * @see app/Http/Controllers/RecommendationController.php:13
 * @route '/recommendations'
 */
recommendations.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: recommendations.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\RecommendationController::__invoke
 * @see app/Http/Controllers/RecommendationController.php:13
 * @route '/recommendations'
 */
    const recommendationsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: recommendations.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\RecommendationController::__invoke
 * @see app/Http/Controllers/RecommendationController.php:13
 * @route '/recommendations'
 */
        recommendationsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: recommendations.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\RecommendationController::__invoke
 * @see app/Http/Controllers/RecommendationController.php:13
 * @route '/recommendations'
 */
        recommendationsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: recommendations.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    recommendations.form = recommendationsForm
/**
 * @see routes/web.php:80
 * @route '/historical-analytics'
 */
export const historicalAnalytics = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: historicalAnalytics.url(options),
    method: 'get',
})

historicalAnalytics.definition = {
    methods: ["get","head"],
    url: '/historical-analytics',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:80
 * @route '/historical-analytics'
 */
historicalAnalytics.url = (options?: RouteQueryOptions) => {
    return historicalAnalytics.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:80
 * @route '/historical-analytics'
 */
historicalAnalytics.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: historicalAnalytics.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:80
 * @route '/historical-analytics'
 */
historicalAnalytics.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: historicalAnalytics.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:80
 * @route '/historical-analytics'
 */
    const historicalAnalyticsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: historicalAnalytics.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:80
 * @route '/historical-analytics'
 */
        historicalAnalyticsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: historicalAnalytics.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:80
 * @route '/historical-analytics'
 */
        historicalAnalyticsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: historicalAnalytics.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    historicalAnalytics.form = historicalAnalyticsForm
/**
 * @see routes/web.php:84
 * @route '/settings'
 */
export const settings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(options),
    method: 'get',
})

settings.definition = {
    methods: ["get","head"],
    url: '/settings',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:84
 * @route '/settings'
 */
settings.url = (options?: RouteQueryOptions) => {
    return settings.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:84
 * @route '/settings'
 */
settings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:84
 * @route '/settings'
 */
settings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: settings.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:84
 * @route '/settings'
 */
    const settingsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: settings.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:84
 * @route '/settings'
 */
        settingsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: settings.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:84
 * @route '/settings'
 */
        settingsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: settings.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    settings.form = settingsForm
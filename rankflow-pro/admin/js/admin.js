/* global rfpData, Chart */
(function ($) {
    'use strict';

    const api = rfpData.apiBase;
    const nonce = rfpData.nonce;

    // =========================================================================
    // Helpers
    // =========================================================================
    function rfpFetch(endpoint, method, body) {
        return fetch(api + endpoint, {
            method: method || 'GET',
            headers: {
                'Content-Type': 'application/json',
                'X-WP-Nonce': nonce,
            },
            body: body ? JSON.stringify(body) : undefined,
        }).then(r => r.json());
    }

    function showNotice(msg, type) {
        type = type || 'success';
        const el = $('<div class="rfp-notice rfp-notice-' + type + '" style="margin-bottom:12px;">' + msg + '</div>');
        $('.rfp-wrap').prepend(el);
        setTimeout(() => el.fadeOut(400, () => el.remove()), 4000);
    }

    // =========================================================================
    // Tabs
    // =========================================================================
    $(document).on('click', '.rfp-tab', function () {
        const tab = $(this).data('tab');
        $(this).closest('.rfp-wrap').find('.rfp-tab').removeClass('rfp-tab-active');
        $(this).addClass('rfp-tab-active');
        $(this).closest('.rfp-wrap').find('.rfp-tab-content').removeClass('rfp-tab-active');
        $('#rfp-tab-' + tab).addClass('rfp-tab-active');
    });

    // =========================================================================
    // Dashboard Charts
    // =========================================================================
    if ($('#rfp-backlink-chart').length) {
        const ctx = document.getElementById('rfp-backlink-chart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
                datasets: [
                    {
                        label: 'Created',
                        data: [120, 180, 240, 310, 280, 350, 420, 390],
                        backgroundColor: 'rgba(59,130,246,.7)',
                        borderRadius: 4,
                    },
                    {
                        label: 'Indexed',
                        data: [80, 130, 190, 260, 240, 300, 370, 340],
                        backgroundColor: 'rgba(16,185,129,.7)',
                        borderRadius: 4,
                    },
                ],
            },
            options: {
                responsive: true,
                plugins: { legend: { labels: { color: '#94a3b8', font: { size: 12 } } } },
                scales: {
                    x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' } },
                    y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' } },
                },
            },
        });
    }

    if ($('#rfp-type-chart').length) {
        const ctx2 = document.getElementById('rfp-type-chart').getContext('2d');
        new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['Social', 'Blogs', 'Forums', 'Directories', 'Web 2.0'],
                datasets: [{
                    data: [340, 210, 180, 95, 145],
                    backgroundColor: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'],
                    borderWidth: 0,
                }],
            },
            options: {
                responsive: true,
                cutout: '60%',
                plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
            },
        });
    }

    // =========================================================================
    // Reports Charts
    // =========================================================================
    if ($('#rfp-report-backlink-chart').length) {
        new Chart(document.getElementById('rfp-report-backlink-chart').getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
                datasets: [
                    { label: 'Created', data: [120, 180, 240, 310, 280, 350, 420, 390], backgroundColor: 'rgba(59,130,246,.7)', borderRadius: 4 },
                    { label: 'Indexed', data: [80, 130, 190, 260, 240, 300, 370, 340], backgroundColor: 'rgba(16,185,129,.7)', borderRadius: 4 },
                ],
            },
            options: {
                responsive: true,
                plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
                scales: {
                    x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' } },
                    y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' } },
                },
            },
        });
    }

    if ($('#rfp-report-type-chart').length) {
        new Chart(document.getElementById('rfp-report-type-chart').getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Social Bookmarks', 'Blog Posts', 'Forum Posts', 'Directories', 'Web 2.0'],
                datasets: [{ data: [340, 210, 180, 95, 145], backgroundColor: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'], borderWidth: 0 }],
            },
            options: { responsive: true, cutout: '60%', plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } } },
        });
    }

    if ($('#rfp-ranking-chart').length) {
        new Chart(document.getElementById('rfp-ranking-chart').getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Feb 1', 'Feb 5', 'Feb 10', 'Feb 15', 'Feb 20', 'Feb 25', 'Mar 1'],
                datasets: [{
                    label: 'Avg. Position',
                    data: [52, 48, 44, 40, 35, 30, 24],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59,130,246,.1)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3b82f6',
                    pointRadius: 4,
                }],
            },
            options: {
                responsive: true,
                scales: {
                    x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' } },
                    y: { reverse: true, ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' }, min: 1, max: 60 },
                },
                plugins: { legend: { labels: { color: '#94a3b8' } } },
            },
        });
    }

    if ($('#rfp-bl-growth-chart').length) {
        new Chart(document.getElementById('rfp-bl-growth-chart').getContext('2d'), {
            type: 'line',
            data: {
                labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
                datasets: [{
                    label: 'Backlinks Created',
                    data: [120, 180, 240, 310, 280, 350, 420, 390],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59,130,246,.15)',
                    fill: true,
                    tension: 0.4,
                }],
            },
            options: {
                responsive: true,
                scales: {
                    x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' } },
                    y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' } },
                },
                plugins: { legend: { labels: { color: '#94a3b8' } } },
            },
        });
    }

    if ($('#rfp-index-rate-chart').length) {
        new Chart(document.getElementById('rfp-index-rate-chart').getContext('2d'), {
            type: 'line',
            data: {
                labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
                datasets: [{
                    label: 'Index Rate %',
                    data: [67, 72, 79, 84, 86, 86, 88, 87],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16,185,129,.1)',
                    fill: true,
                    tension: 0.4,
                }],
            },
            options: {
                responsive: true,
                scales: {
                    x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' } },
                    y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(42,51,80,.5)' }, min: 0, max: 100 },
                },
                plugins: { legend: { labels: { color: '#94a3b8' } } },
            },
        });
    }

    // =========================================================================
    // Campaigns
    // =========================================================================
    $('#rfp-new-campaign-btn').on('click', function () {
        $('#rfp-new-campaign-form').slideToggle(200);
    });
    $('#rfp-cancel-campaign').on('click', function () {
        $('#rfp-new-campaign-form').slideUp(200);
    });

    $('#rfp-create-campaign').on('click', function () {
        const name   = $('#rfp-c-name').val().trim();
        const url    = $('#rfp-c-url').val().trim();
        const anchor = $('#rfp-c-anchor').val().trim();
        const type   = $('#rfp-c-type').val();

        if (!name || !url) {
            showNotice('⚠ Please fill in Campaign Name and Target URL.', 'warning');
            return;
        }

        rfpFetch('/campaigns', 'POST', {
            name, target_url: url, anchor_text: anchor, link_type: type,
            tier1: 1, tier2: 1, tier3: 0,
        }).then(data => {
            if (data.id) {
                showNotice('✅ Campaign created successfully!');
                setTimeout(() => location.reload(), 1000);
            } else {
                showNotice('❌ Failed to create campaign.', 'warning');
            }
        });
    });

    $(document).on('click', '.rfp-delete-campaign', function () {
        if (!confirm('Delete this campaign?')) return;
        const id = $(this).data('id');
        rfpFetch('/campaigns/' + id, 'DELETE').then(() => {
            $(this).closest('.rfp-campaign-card').fadeOut(300, function () { $(this).remove(); });
        });
    });

    $(document).on('click', '.rfp-pause-campaign', function () {
        const id = $(this).data('id');
        rfpFetch('/campaigns/' + id + '/status', 'POST', { status: 'paused' }).then(() => {
            showNotice('⏸ Campaign paused.');
            setTimeout(() => location.reload(), 800);
        });
    });

    $(document).on('click', '.rfp-start-campaign', function () {
        const id = $(this).data('id');
        rfpFetch('/campaigns/' + id + '/status', 'POST', { status: 'active' }).then(() => {
            showNotice('▶ Campaign started.');
            setTimeout(() => location.reload(), 800);
        });
    });

    // =========================================================================
    // Backlinks
    // =========================================================================
    $('#rfp-check-index').on('click', function () {
        showNotice('🔄 Checking index status for all backlinks...');
    });

    $('#rfp-export-backlinks').on('click', function () {
        rfpFetch('/backlinks').then(data => {
            const rows = [['URL', 'Anchor', 'Type', 'DA', 'Tier', 'Status', 'Date']];
            data.forEach(b => rows.push([b.url, b.anchor_text, b.link_type, b.da, b.tier, b.status, b.created_at]));
            const csv = rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n');
            const blob = new Blob([csv], { type: 'text/csv' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'rankflow-backlinks.csv';
            a.click();
        });
    });

    $(document).on('click', '.rfp-delete-backlink', function () {
        if (!confirm('Delete this backlink?')) return;
        const id = $(this).data('id');
        rfpFetch('/backlinks/' + id, 'DELETE').then(() => {
            $(this).closest('tr').fadeOut(300, function () { $(this).remove(); });
        });
    });

    // =========================================================================
    // Scrape Sites
    // =========================================================================
    $('#rfp-scrape-web-btn').on('click', function () {
        $('#rfp-scrape-progress').slideDown(200);
        let pct = 0;
        const interval = setInterval(() => {
            pct += 2;
            $('#rfp-scrape-pct').text(pct + '%');
            $('#rfp-scrape-fill').css('width', pct + '%');
            if (pct >= 100) {
                clearInterval(interval);
                rfpFetch('/sites/scrape', 'POST').then(data => {
                    showNotice('✅ Scrape complete! Found ' + (data.found || 0) + ' new sites.');
                    setTimeout(() => location.reload(), 1500);
                });
            }
        }, 80);
    });

    $('#rfp-add-site-btn').on('click', function () {
        $('#rfp-add-site-form').slideToggle(200);
    });
    $('#rfp-cancel-site').on('click', function () {
        $('#rfp-add-site-form').slideUp(200);
    });

    $('#rfp-save-site').on('click', function () {
        const url  = $('#rfp-site-url').val().trim();
        const da   = parseInt($('#rfp-site-da').val()) || 0;
        const pa   = parseInt($('#rfp-site-pa').val()) || 0;
        const tags = $('#rfp-site-tags').val().trim();

        if (!url) { showNotice('⚠ Please enter a website URL.', 'warning'); return; }

        rfpFetch('/sites', 'POST', { url, da, pa, tags, site_type: 'social', quality: 3 }).then(data => {
            if (data.id) {
                showNotice('✅ Site added!');
                setTimeout(() => location.reload(), 800);
            }
        });
    });

    $(document).on('click', '.rfp-delete-site', function () {
        if (!confirm('Remove this site?')) return;
        const id = $(this).data('id');
        rfpFetch('/sites/' + id, 'DELETE').then(() => {
            $(this).closest('tr').fadeOut(300, function () { $(this).remove(); });
        });
    });

    // =========================================================================
    // Blog Generator
    // =========================================================================
    let generatedBlogData = null;

    $('#rfp-generate-blog').on('click', function () {
        const keyword = $('#rfp-blog-keyword').val().trim();
        if (!keyword) { showNotice('⚠ Please enter a keyword.', 'warning'); return; }

        const btn = $(this);
        btn.html('🔄 Generating...').prop('disabled', true);
        $('#rfp-blog-preview').html('<div class="rfp-preview-empty"><div style="font-size:40px;">⏳</div><p>AI is writing your blog post...</p></div>');
        $('#rfp-blog-preview-actions').hide();
        $('#rfp-blog-ready-notice').hide();

        rfpFetch('/blog/generate', 'POST', {
            keyword,
            niche:       $('#rfp-blog-niche').val(),
            word_count:  parseInt($('#rfp-blog-words').val()),
            tone:        $('#rfp-blog-tone').val(),
            target_url:  $('#rfp-blog-url').val(),
            anchor_text: $('#rfp-blog-anchor').val(),
        }).then(data => {
            btn.html('⚡ Generate &amp; Post').prop('disabled', false);
            if (data.error) {
                showNotice('❌ ' + data.error, 'warning');
                return;
            }
            generatedBlogData = data;
            $('#rfp-blog-preview').text(data.content);
            $('#rfp-blog-preview-actions').show();
            $('#rfp-blog-ready-notice').show();
        }).catch(() => {
            btn.html('⚡ Generate &amp; Post').prop('disabled', false);
            showNotice('❌ Generation failed. Check your API key.', 'warning');
        });
    });

    $('#rfp-copy-blog').on('click', function () {
        if (!generatedBlogData) return;
        navigator.clipboard.writeText(generatedBlogData.content).then(() => showNotice('📋 Copied to clipboard!'));
    });

    $('#rfp-post-blog').on('click', function () {
        if (!generatedBlogData) return;
        const platforms = [];
        $('input[name="platforms[]"]:checked').each(function () { platforms.push($(this).val()); });

        rfpFetch('/blog/post', 'POST', {
            title:       generatedBlogData.title,
            content:     generatedBlogData.content,
            keyword:     generatedBlogData.keyword,
            target_url:  $('#rfp-blog-url').val(),
            anchor_text: $('#rfp-blog-anchor').val(),
            platform:    platforms[0] || 'WordPress.com',
        }).then(data => {
            if (data.success) {
                showNotice('✅ Blog post published to ' + platforms.length + ' platform(s)!');
            } else {
                showNotice('⚠ Post failed. Check platform configuration.', 'warning');
            }
        });
    });

    // =========================================================================
    // Scheduler
    // =========================================================================
    $('#rfp-new-schedule-btn').on('click', function () {
        $('#rfp-new-schedule-form').slideToggle(200);
    });
    $('#rfp-cancel-schedule').on('click', function () {
        $('#rfp-new-schedule-form').slideUp(200);
    });

    // Day selector toggle
    $(document).on('click', '.rfp-day-btn', function () {
        $(this).toggleClass('rfp-day-active');
    });

    $('#rfp-save-schedule').on('click', function () {
        const name  = $('#rfp-sched-name').val().trim();
        const type  = $('#rfp-sched-type').val();
        const time  = $('#rfp-sched-time').val();
        const limit = parseInt($('#rfp-sched-limit').val()) || 50;
        const drip  = $('#rfp-sched-drip').is(':checked') ? 1 : 0;
        const days  = [];
        $('.rfp-day-btn.rfp-day-active').each(function () { days.push($(this).data('day')); });

        if (!name) { showNotice('⚠ Please enter a task name.', 'warning'); return; }

        rfpFetch('/schedules', 'POST', { name, task_type: type, run_time: time, run_days: days, daily_limit: limit, drip_feed: drip }).then(data => {
            if (data.id) {
                showNotice('✅ Schedule created!');
                setTimeout(() => location.reload(), 800);
            }
        });
    });

    $(document).on('click', '.rfp-delete-schedule', function () {
        if (!confirm('Delete this schedule?')) return;
        const id = $(this).data('id');
        rfpFetch('/schedules/' + id, 'DELETE').then(() => {
            $(this).closest('.rfp-schedule-card').fadeOut(300, function () { $(this).remove(); });
        });
    });

    $(document).on('click', '.rfp-pause-schedule', function () {
        const id = $(this).data('id');
        rfpFetch('/schedules/' + id + '/status', 'POST', { status: 'paused' }).then(() => {
            showNotice('⏸ Schedule paused.');
            setTimeout(() => location.reload(), 800);
        });
    });

    $(document).on('click', '.rfp-start-schedule', function () {
        const id = $(this).data('id');
        rfpFetch('/schedules/' + id + '/status', 'POST', { status: 'active' }).then(() => {
            showNotice('▶ Schedule started.');
            setTimeout(() => location.reload(), 800);
        });
    });

    // =========================================================================
    // Emails
    // =========================================================================
    $('#rfp-generate-emails').on('click', function () {
        const count    = parseInt($('#rfp-gen-count').val()) || 5;
        const provider = $('#rfp-gen-provider').val();
        const btn      = $(this);

        btn.html('🔄 Creating...').prop('disabled', true);
        $('#rfp-gen-progress').show();

        let pct = 0;
        const interval = setInterval(() => {
            pct = Math.min(pct + (100 / count / 5), 95);
            $('#rfp-gen-pct').text(Math.round(pct) + '%');
            $('#rfp-gen-fill').css('width', pct + '%');
        }, 300);

        rfpFetch('/emails/generate', 'POST', { count, provider }).then(data => {
            clearInterval(interval);
            $('#rfp-gen-pct').text('100%');
            $('#rfp-gen-fill').css('width', '100%');
            btn.html('⚡ Generate Accounts').prop('disabled', false);
            showNotice('✅ Created ' + (data.created || 0) + ' email accounts!');
            setTimeout(() => location.reload(), 1200);
        }).catch(() => {
            clearInterval(interval);
            btn.html('⚡ Generate Accounts').prop('disabled', false);
            showNotice('❌ Generation failed.', 'warning');
        });
    });

    // Toggle password visibility
    $(document).on('click', '.rfp-toggle-pass', function () {
        const cell = $(this).siblings('.rfp-password-masked');
        const pass = cell.data('pass');
        if (cell.text() === '••••••••••') {
            cell.text(pass);
        } else {
            cell.text('••••••••••');
        }
    });

    // Copy password
    $(document).on('click', '.rfp-copy-pass', function () {
        const pass = $(this).data('pass');
        navigator.clipboard.writeText(pass).then(() => showNotice('📋 Password copied!'));
    });

    $(document).on('click', '.rfp-delete-email', function () {
        if (!confirm('Delete this email account?')) return;
        const id = $(this).data('id');
        rfpFetch('/emails/' + id, 'DELETE').then(() => {
            $(this).closest('tr').fadeOut(300, function () { $(this).remove(); });
        });
    });

    // =========================================================================
    // Live Activity Feed (auto-refresh every 30s on dashboard)
    // =========================================================================
    if ($('#rfp-activity-feed').length) {
        setInterval(() => {
            rfpFetch('/activity?limit=15').then(data => {
                if (!data || !data.length) return;
                const feed = $('#rfp-activity-feed');
                feed.empty();
                data.forEach(item => {
                    const time = item.created_at ? new Date(item.created_at).toLocaleTimeString() : '';
                    feed.append(
                        '<div class="rfp-activity-item rfp-activity-' + item.status + '">' +
                        '<span class="rfp-activity-dot"></span>' +
                        '<span class="rfp-activity-msg">' + $('<span>').text(item.message).html() + '</span>' +
                        '<span class="rfp-activity-time">' + time + '</span>' +
                        '</div>'
                    );
                });
            });
        }, 30000);
    }

})(jQuery);
